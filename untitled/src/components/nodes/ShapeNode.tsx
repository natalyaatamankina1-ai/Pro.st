import { memo } from "react";
import { Handle, Position, NodeProps, Node } from "@xyflow/react";
import { ShapeNodeData } from "../../types";
import { getGradientString, getNodeStyle, getDropShadow } from "../../utils";

export const ShapeNode = memo(
  ({ data, selected }: NodeProps<Node<ShapeNodeData>>) => {
    const width = data.width || 120;
    const height = data.height || 120;

    let clipPath = "none";
    let borderRadius = "0px";

    switch (data.shape) {
      case "rounded":
        borderRadius = "16px";
        break;
      case "circle":
        clipPath = "circle(50% at 50% 50%)";
        borderRadius = "50%";
        break;
      case "diamond":
        clipPath = "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)";
        break;
      case "hexagon":
        clipPath =
          "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";
        break;
      case "triangle":
        clipPath = "polygon(50% 0%, 100% 100%, 0% 100%)";
        break;
      case "rectangle":
      default:
        borderRadius = "0px";
        break;
    }

    const baseStyle = getNodeStyle(data);
    const isClipped = data.shape !== "rectangle" && data.shape !== "rounded";
    const dropShadow =
      isClipped && baseStyle.boxShadow
        ? getDropShadow(baseStyle.boxShadow.toString())
        : undefined;

    if (isClipped) {
      delete baseStyle.boxShadow;
    }

    return (
      <div
        style={{ filter: dropShadow, width, height }}
        className={`relative ${selected ? "ring-2 ring-primary ring-blue-500 ring-offset-2" : ""}`}
      >
        <div
          className="absolute inset-0 flex items-center justify-center p-4 min-w-[50px] min-h-[50px]"
          style={{
            ...baseStyle,
            borderRadius:
              data.shape === "rounded" || data.shape === "circle"
                ? borderRadius
                : baseStyle.borderRadius,
            clipPath: isClipped ? clipPath : undefined,
            width: "100%",
            height: "100%",
          }}
        >
          <div
            className="whitespace-pre-wrap outline-none text-center"
            style={{
              backgroundImage: getGradientString(data.textGradient),
              WebkitBackgroundClip: data.textGradient?.enabled
                ? "text"
                : undefined,
              WebkitTextFillColor: data.textGradient?.enabled
                ? "transparent"
                : undefined,
              color: data.textGradient?.enabled
                ? "transparent"
                : data.color || "#000",
              fontSize: `${data.fontSize || 16}px`,
              fontWeight: data.fontWeight || "normal",
            }}
          >
            {data.text || "Shape"}
          </div>
        </div>

        <Handle
          type="source"
          position={Position.Top}
          id="top"
          className="w-3 h-3 rounded-full border-2 border-white bg-blue-500 hover:bg-blue-600 transition-colors z-10"
        />
        <Handle
          type="source"
          position={Position.Bottom}
          id="bottom"
          className="w-3 h-3 rounded-full border-2 border-white bg-blue-500 hover:bg-blue-600 transition-colors z-10"
        />
        <Handle
          type="source"
          position={Position.Left}
          id="left"
          className="w-3 h-3 rounded-full border-2 border-white bg-blue-500 hover:bg-blue-600 transition-colors z-10"
        />
        <Handle
          type="source"
          position={Position.Right}
          id="right"
          className="w-3 h-3 rounded-full border-2 border-white bg-blue-500 hover:bg-blue-600 transition-colors z-10"
        />
      </div>
    );
  },
);
