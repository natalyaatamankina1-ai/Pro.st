import React, { useState } from "react";
import * as htmlToImage from "html-to-image";
import { Camera, X, Image as ImageIcon, FileText } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { jsPDF } from "jspdf";
import * as gifenc from "gifenc";

export const ExportOverlay = ({
  onClose,
  containerSelector,
}: {
  onClose: () => void;
  containerSelector: string;
}) => {
  const [startPos, setStartPos] = useState<{ x: number; y: number } | null>(
    null,
  );
  const [currentPos, setCurrentPos] = useState<{ x: number; y: number } | null>(
    null,
  );
  const [isExporting, setIsExporting] = useState(false);
  const [quality, setQuality] = useState<number>(2);
  const [format, setFormat] = useState<"png" | "pdf" | "gif">("png");
  const { t, theme } = useAppContext();

  const handleMouseDown = (e: React.MouseEvent) => {
    setStartPos({ x: e.clientX, y: e.clientY });
    setCurrentPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (startPos) {
      setCurrentPos({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = async () => {
    if (!startPos || !currentPos) return;

    const x = Math.min(startPos.x, currentPos.x);
    const y = Math.min(startPos.y, currentPos.y);
    const width = Math.abs(startPos.x - currentPos.x);
    const height = Math.abs(startPos.y - currentPos.y);

    setStartPos(null);
    setCurrentPos(null);
    setIsExporting(true);

    // Give UI time to update spinner
    await new Promise((r) => setTimeout(r, 100));

    if (width > 20 && height > 20) {
      await captureArea(x, y, width, height);
    }

    setIsExporting(false);
    onClose();
  };

  const captureArea = async (
    x: number,
    y: number,
    width: number,
    height: number,
  ) => {
    try {
      const node = document.querySelector(containerSelector) as HTMLElement;
      if (!node) {
        console.error("Could not find flow container to export");
        return;
      }

      const scale = format === "gif" ? Math.min(quality, 2) : quality; // limit gif scale to 2 to prevent huge memory
      const qualityLabel =
        quality === 1
          ? "720p"
          : quality === 2
            ? "1080p"
            : quality === 3
              ? "2K"
              : "4K";

      const getCroppedCanvas = async () => {
        const dataUrl = await htmlToImage.toPng(node, {
          backgroundColor: theme === "dark" ? "#111827" : "#f9fafb",
          pixelRatio: scale,
          onclone: (clonedDoc: any, clonedNode: any) => {
            const originalElements = [node, ...Array.from(node.querySelectorAll("*"))];
            const clonedElements = [clonedNode, ...Array.from(clonedNode.querySelectorAll("*"))];
            for (let j = 0; j < originalElements.length; j++) {
              const orig = originalElements[j] as HTMLElement | SVGElement;
              const clone = clonedElements[j] as HTMLElement | SVGElement;
              if (!orig || !clone) continue;
              
              const comp = window.getComputedStyle(orig);
              const anims = typeof orig.getAnimations === 'function' ? orig.getAnimations() : [];
              
              if (anims.length > 0) {
                // Freeze CSS animations at their exact current time
                clone.style.setProperty('animation-play-state', 'paused', 'important');
                const currentTime = anims[0].currentTime || 0;
                
                if (comp.animationName && comp.animationName !== "none") {
                  const numAnims = comp.animationName.split(',').length;
                  const delays = Array(numAnims).fill(`-${currentTime}ms`).join(', ');
                  clone.style.setProperty('animation-delay', delays, 'important');
                }
              }

              // Fallback: manually copy interpolated values for properties that might not freeze well
              // or for CSS transitions
              if (
                (comp.animationName && comp.animationName !== "none") ||
                (comp.transitionDuration && parseFloat(comp.transitionDuration) > 0)
              ) {
                clone.style.setProperty('transition', 'none', 'important');
                
                if (comp.transform !== "none") {
                  clone.style.setProperty('transform', comp.transform, 'important');
                }
                clone.style.setProperty('opacity', comp.opacity, 'important');
                
                if (comp.filter !== "none") {
                  clone.style.setProperty('filter', comp.filter, 'important');
                }
                
                if (orig instanceof SVGElement || ['path', 'circle', 'rect', 'line', 'polygon', 'polyline'].includes(orig.tagName.toLowerCase())) {
                  clone.style.setProperty('stroke-dashoffset', comp.strokeDashoffset, 'important');
                  clone.style.setProperty('stroke-dasharray', comp.strokeDasharray, 'important');
                  clone.style.setProperty('stroke-width', comp.strokeWidth, 'important');
                }
              }
            }
          }
        });

        const img = new Image();
        img.src = dataUrl;
        await new Promise((r) => { img.onload = r; });

        const canvas = document.createElement("canvas");
        canvas.width = width * scale;
        canvas.height = height * scale;
        const ctx = canvas.getContext("2d");
        if (!ctx) return null;

        const nodeRect = node.getBoundingClientRect();
        const relativeX = x - nodeRect.left;
        const relativeY = y - nodeRect.top;

        ctx.drawImage(
          img,
          relativeX * scale,
          relativeY * scale,
          width * scale,
          height * scale,
          0,
          0,
          width * scale,
          height * scale,
        );
        return canvas;
      };

      if (format === "gif") {
        const gif = gifenc.GIFEncoder();
        const framesCount = 20; 
        const targetDelayMs = 100; // aim for 10fps
        
        let lastFrameTime = performance.now();
        
        for (let i = 0; i < framesCount; i++) {
          const startTime = performance.now();
          const canvas = await getCroppedCanvas();
          if (!canvas) continue;
          
          const ctx = canvas.getContext("2d");
          if (!ctx) continue;
          
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const palette = gifenc.quantize(imgData.data, 256, { format: 'rgba4444' });
          const index = gifenc.applyPalette(imgData.data, palette, 'rgba4444');

          const now = performance.now();
          const frameDuration = Math.round(now - lastFrameTime);
          
          gif.writeFrame(index, canvas.width, canvas.height, {
            palette,
            delay: frameDuration
          });
          
          lastFrameTime = now;
          
          const elapsed = performance.now() - startTime;
          const waitTime = Math.max(5, targetDelayMs - elapsed); // yield slightly
          await new Promise(r => setTimeout(r, waitTime));
        }

        gif.finish();
        const bytes = gif.bytes();
        const blob = new Blob([bytes], { type: 'image/gif' });
        const finalUrl = URL.createObjectURL(blob);
        
        const link = document.createElement("a");
        link.download = `scheme-export-${qualityLabel}-${Date.now()}.gif`;
        link.href = finalUrl;
        link.click();
        
      } else {
        const canvas = await getCroppedCanvas();
        if (!canvas) throw new Error("Canvas generation failed");
        
        const finalUrl = canvas.toDataURL("image/png", 1.0);

        if (format === "pdf") {
          // Create PDF
          // width and height are in pixels, jsPDF default is mm, but we can set unit to px or points
          const pdf = new jsPDF({
            orientation: width > height ? "l" : "p",
            unit: "px",
            format: [width, height]
          });
          pdf.addImage(finalUrl, "PNG", 0, 0, width, height);
          pdf.save(`scheme-export-${qualityLabel}-${Date.now()}.pdf`);
        } else {
          const link = document.createElement("a");
          link.download = `scheme-export-${qualityLabel}-${Date.now()}.png`;
          link.href = finalUrl;
          link.click();
        }
      }
    } catch (err) {
      console.error("Failed to export image:", err);
      alert("Failed to export. Please try again.");
    }
  };

  const selectionStyle =
    startPos && currentPos
      ? {
          left: Math.min(startPos.x, currentPos.x),
          top: Math.min(startPos.y, currentPos.y),
          width: Math.abs(startPos.x - currentPos.x),
          height: Math.abs(startPos.y - currentPos.y),
        }
      : {};

  return (
    <div
      className="fixed inset-0 z-50 bg-black/30 cursor-crosshair select-none"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <div
        className="absolute top-6 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-800 px-5 py-3 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center gap-3 text-sm font-medium text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 cursor-default"
        onMouseDown={(e) => e.stopPropagation()}
        onMouseMove={(e) => e.stopPropagation()}
        onMouseUp={(e) => e.stopPropagation()}
      >
        {isExporting ? (
          <span className="flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            {t("export.highQuality")}
          </span>
        ) : (
          <span className="flex items-center gap-3">
            <div className="bg-blue-100 dark:bg-blue-900/50 p-1.5 rounded-full">
              <Camera
                size={16}
                className="text-blue-600 dark:text-blue-400 animate-pulse"
              />
            </div>
            {t("export.drag")}
          </span>
        )}
        <div className="w-px h-5 bg-gray-200 dark:bg-gray-600 mx-1"></div>

        <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-md">
          {(["png", "pdf", "gif"] as const).map((fmt) => (
            <button
              key={fmt}
              onClick={(e) => {
                e.stopPropagation();
                setFormat(fmt);
              }}
              disabled={isExporting}
              className={`px-2 py-0.5 text-xs font-bold rounded-sm transition-colors ${
                format === fmt
                  ? "bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              }`}
            >
              {fmt.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-md">
          {[
            { v: 1, l: t("export.normal") },
            { v: 2, l: t("export.high") },
            { v: 3, l: t("export.ultra") },
            { v: 4, l: t("export.max") }
          ].map((q) => (
            <button
              key={q.v}
              onClick={(e) => {
                e.stopPropagation();
                setQuality(q.v);
              }}
              disabled={isExporting}
              className={`px-2 py-0.5 text-xs font-bold rounded-sm transition-colors ${
                quality === q.v
                  ? "bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              }`}
            >
              {q.l}
            </button>
          ))}
        </div>

        <div className="w-px h-5 bg-gray-200 dark:bg-gray-600 mx-1"></div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="p-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          title="Cancel"
          disabled={isExporting}
        >
          <X size={16} />
        </button>
      </div>

      {startPos && currentPos && (
        <div
          className="absolute border-2 border-blue-500 bg-blue-500/20 pointer-events-none rounded-sm shadow-[0_0_0_9999px_rgba(0,0,0,0.4)]"
          style={selectionStyle}
        >
          <div className="absolute top-0 left-0 w-2 h-2 bg-white border border-blue-500 -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute top-0 right-0 w-2 h-2 bg-white border border-blue-500 translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-2 h-2 bg-white border border-blue-500 -translate-x-1/2 translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-2 h-2 bg-white border border-blue-500 translate-x-1/2 translate-y-1/2"></div>
        </div>
      )}
    </div>
  );
};

