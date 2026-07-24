import { memo } from "react";
import { Handle, Position, NodeProps, Node } from "@xyflow/react";
import { ImageNodeData } from "../../types";
import { Image as ImageIcon } from "lucide-react";
import { getGradientString, getNodeStyle } from "../../utils";

export const ImageNode = memo(
  ({ data, selected }: NodeProps<Node<ImageNodeData>>) => {
    return (
      <div
        className={`relative shadow-sm overflow-hidden flex items-center justify-center ${
          selected ? "ring-2 ring-primary ring-blue-500 ring-offset-2" : ""
        }`}
        style={{
          width: data.width || 200,
          height: data.height || 200,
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

        {data.url ? (
          <img
            src={data.url}
            alt="node image"
            className="w-full h-full object-cover pointer-events-none"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400">
            <ImageIcon size={32} />
            <span className="text-sm mt-2">No Image</span>
          </div>
        )}
      </div>
    );
  },
);
