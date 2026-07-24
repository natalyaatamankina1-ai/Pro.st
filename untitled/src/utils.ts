import { GradientConfig } from "./types";
import React from "react";

export function getGradientString(
  gradient?: GradientConfig,
): string | undefined {
  if (!gradient?.enabled) return undefined;

  const colors = [gradient.color1, gradient.color2];
  if (gradient.color3) colors.push(gradient.color3);
  if (gradient.color4) colors.push(gradient.color4);

  const colorStops = colors.join(", ");

  if (gradient.direction === "radial" || gradient.direction === "circle") {
    return `radial-gradient(circle, ${colorStops})`;
  }
  return `linear-gradient(${gradient.direction || "to right"}, ${colorStops})`;
}

export function getDropShadow(boxShadow: string): string | undefined {
  if (!boxShadow || boxShadow === "none") return undefined;
  if (boxShadow.includes("0 1px 2px 0 rgb(0 0 0 / 0.05)"))
    return "drop-shadow(0 1px 2px rgba(0,0,0,0.05))";
  if (boxShadow.includes("0 4px 6px -1px rgb(0 0 0 / 0.1)"))
    return "drop-shadow(0 4px 6px rgba(0,0,0,0.1))";
  if (boxShadow.includes("0 10px 15px -3px rgb(0 0 0 / 0.1)"))
    return "drop-shadow(0 10px 15px rgba(0,0,0,0.1))";
  if (boxShadow.includes("0 20px 25px -5px rgb(0 0 0 / 0.1)"))
    return "drop-shadow(0 20px 25px rgba(0,0,0,0.1))";
  if (boxShadow.includes("rgba(59, 130, 246, 0.5)"))
    return "drop-shadow(0 0 10px rgba(59,130,246,0.5))";
  if (boxShadow.includes("rgba(16, 185, 129, 0.5)"))
    return "drop-shadow(0 0 10px rgba(16,185,129,0.5))";
  return undefined;
}

export function getNodeStyle(data: any): React.CSSProperties {
  const styles: React.CSSProperties = {
    borderRadius: `${data.borderRadius ?? 6}px`,
    borderWidth: `${data.borderWidth ?? 2}px`,
    borderStyle: "solid",
    boxShadow: data.boxShadow || "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  };

  const bgGradient = getGradientString(data.gradient);
  const bgColor = data.backgroundColor || "#ffffff";

  if (data.borderGradient?.enabled) {
    const bgLayer = bgGradient || `linear-gradient(${bgColor}, ${bgColor})`;
    styles.borderColor = "transparent";
    styles.backgroundImage = `${bgLayer}, ${getGradientString(data.borderGradient)}`;
    styles.backgroundOrigin = "border-box";
    styles.backgroundClip = "padding-box, border-box";
  } else {
    styles.borderColor = data.borderColor ?? "#e5e7eb";
    if (bgGradient) {
      styles.background = bgGradient;
    } else {
      styles.backgroundColor = bgColor;
    }
  }

  return styles;
}
