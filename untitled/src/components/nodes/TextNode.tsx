import { memo } from "react";
import { Handle, Position, NodeProps, Node } from "@xyflow/react";
import { TextNodeData } from "../../types";
import { getGradientString, getNodeStyle } from "../../utils";

export const TextNode = memo(
  ({ data, selected }: NodeProps<Node<TextNodeData>>) => {
    return (
      <div
        className={`relative p-4 shadow-sm min-w-[150px] min-h-[50px] ${selected ? "ring-2 ring-primary ring-blue-500 ring-offset-2" : ""}`}
        style={{
          ...getNodeStyle(data),
          color: data.color || "#000000",
          fontSize: `${data.fontSize || 16}px`,
          fontWeight: data.fontWeight || "normal",
        }}
      >
        <Handle
          type="source"
          position={Position.Top}
          id="top"
          className="w-3 h-3 rounded-full border-2 border-white bg-blue-500 hover:bg-blue-600 transition-colors"
        />
        <Handle
          type="source"
          position={Position.Bottom}
          id="bottom"
          className="w-3 h-3 rounded-full border-2 border-white bg-blue-500 hover:bg-blue-600 transition-colors"
        />
        <Handle
          type="source"
          position={Position.Left}
          id="left"
          className="w-3 h-3 rounded-full border-2 border-white bg-blue-500 hover:bg-blue-600 transition-colors"
        />
        <Handle
          type="source"
          position={Position.Right}
          id="right"
          className="w-3 h-3 rounded-full border-2 border-white bg-blue-500 hover:bg-blue-600 transition-colors"
        />

        <div
          className="whitespace-pre-wrap outline-none"
          style={{
            backgroundImage: getGradientString(data.textGradient),
            WebkitBackgroundClip: data.textGradient?.enabled
              ? "text"
              : undefined,
            WebkitTextFillColor: data.textGradient?.enabled
              ? "transparent"
              : undefined,
            color: data.textGradient?.enabled ? "transparent" : undefined,
          }}
        >
          {data.text || "Type something..."}
        </div>
      </div>
    );
  },
);
