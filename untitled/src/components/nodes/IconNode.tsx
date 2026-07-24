import { memo } from "react";
import { Handle, Position, NodeProps, Node } from "@xyflow/react";
import { IconNodeData } from "../../types";
import { getGradientString, getNodeStyle } from "../../utils";
import * as LucideIcons from "lucide-react";

export const IconNode = memo(
  ({ id, data, selected }: NodeProps<Node<IconNodeData>>) => {
    const IconComponent =
      (LucideIcons as any)[data.iconName] || LucideIcons.HelpCircle;

    let x1 = "0%",
      y1 = "0%",
      x2 = "100%",
      y2 = "0%";
    if (data.iconGradient?.direction === "to bottom") {
      x2 = "0%";
      y2 = "100%";
    } else if (data.iconGradient?.direction === "135deg") {
      x2 = "100%";
      y2 = "100%";
    } else if (data.iconGradient?.direction === "45deg") {
      y1 = "100%";
      y2 = "0%";
      x1 = "0%";
      x2 = "100%";
    }

    return (
      <div
        className={`relative flex items-center justify-center p-4 min-w-[50px] min-h-[50px] ${selected ? "ring-2 ring-primary ring-blue-500 ring-offset-2" : ""}`}
        style={{
          ...getNodeStyle(data),
        }}
      >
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

        <div
          style={{
            color: data.color || "#000000",
          }}
          className={`flex items-center justify-center ${
            data.animation === "spin"
              ? "animate-spin"
              : data.animation === "spin-slow"
                ? "animate-spin-slow"
                : data.animation === "pulse"
                  ? "animate-pulse"
                  : data.animation === "pulse-glow"
                    ? "animate-pulse-glow"
                    : data.animation === "bounce"
                      ? "animate-bounce"
                      : data.animation === "bounce-soft"
                        ? "animate-bounce-soft"
                        : data.animation === "ping"
                          ? "animate-ping"
                          : data.animation === "float"
                            ? "animate-float"
                            : data.animation === "wiggle"
                              ? "animate-wiggle"
                              : data.animation === "heartbeat"
                                ? "animate-heartbeat"
                                : ""
          }`}
        >
          {data.iconGradient?.enabled ? (
            <svg width={0} height={0} className="absolute">
              <defs>
                {data.iconGradient.direction === "radial" ? (
                  <radialGradient
                    id={`icon-gradient-${id}`}
                    cx="50%"
                    cy="50%"
                    r="50%"
                    fx="50%"
                    fy="50%"
                  >
                    <stop offset="0%" stopColor={data.iconGradient.color1} />
                    <stop offset="100%" stopColor={data.iconGradient.color2} />
                    {data.iconGradient.color3 && (
                      <stop offset="50%" stopColor={data.iconGradient.color3} />
                    )}
                    {data.iconGradient.color4 && (
                      <stop offset="75%" stopColor={data.iconGradient.color4} />
                    )}
                  </radialGradient>
                ) : (
                  <linearGradient
                    id={`icon-gradient-${id}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                  >
                    <stop offset="0%" stopColor={data.iconGradient.color1} />
                    <stop offset="100%" stopColor={data.iconGradient.color2} />
                    {data.iconGradient.color3 && (
                      <stop offset="50%" stopColor={data.iconGradient.color3} />
                    )}
                    {data.iconGradient.color4 && (
                      <stop offset="75%" stopColor={data.iconGradient.color4} />
                    )}
                  </linearGradient>
                )}
              </defs>
            </svg>
          ) : null}

          <IconComponent
            size={data.iconSize || 24}
            style={
              data.iconGradient?.enabled
                ? { stroke: `url(#icon-gradient-${id})` }
                : {}
            }
          />
        </div>
      </div>
    );
  },
);
