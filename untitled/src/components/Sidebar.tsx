import React from "react";
import {
  AppNode,
  AppEdge,
  TextNodeData,
  ImageNodeData,
  ChartNodeData,
} from "../types";
import { Settings2 } from "lucide-react";
import { MarkerType } from "@xyflow/react";
import { useAppContext } from "../context/AppContext";

const ColorOrGradientPicker = ({
  label,
  colorValue,
  onColorChange,
  gradientValue,
  onGradientChange,
  showRadial = false,
}: {
  label: string;
  colorValue: string;
  onColorChange: (val: string) => void;
  gradientValue:
    | {
        enabled: boolean;
        color1: string;
        color2: string;
        color3?: string;
        color4?: string;
        direction?: string;
      }
    | undefined;
  onGradientChange: (
    val:
      | {
          enabled: boolean;
          color1: string;
          color2: string;
          color3?: string;
          color4?: string;
          direction: string;
        }
      | undefined,
  ) => void;
  showRadial?: boolean;
}) => {
  const isGradient = gradientValue?.enabled || false;
  const currentGradient = gradientValue || {
    enabled: false,
    color1: colorValue || "#ffffff",
    color2: "#3b82f6",
    color3: undefined,
    color4: undefined,
    direction: "to right",
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <select
          className="border border-gray-300 rounded-md p-1 text-xs"
          value={isGradient ? "gradient" : "solid"}
          onChange={(e) => {
            if (e.target.value === "gradient") {
              onGradientChange({
                ...currentGradient,
                direction: currentGradient.direction || "to right",
                enabled: true,
              });
            } else {
              onGradientChange(undefined);
            }
          }}
        >
          <option value="solid">Solid</option>
          <option value="gradient">Gradient</option>
        </select>
      </div>

      {!isGradient ? (
        <input
          type="color"
          className="w-full h-10 p-1 border border-gray-300 rounded-md cursor-pointer mb-2"
          value={colorValue || "#000000"}
          onChange={(e) => onColorChange(e.target.value)}
        />
      ) : (
        <div className="space-y-2 p-3 bg-gray-50 border border-gray-100 rounded-md mt-2">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Color 1
              </label>
              <input
                type="color"
                className="w-full h-8 p-0.5 border border-gray-300 rounded cursor-pointer"
                value={currentGradient.color1}
                onChange={(e) =>
                  onGradientChange({
                    ...currentGradient,
                    direction: currentGradient.direction || "to right",
                    color1: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Color 2
              </label>
              <input
                type="color"
                className="w-full h-8 p-0.5 border border-gray-300 rounded cursor-pointer"
                value={currentGradient.color2}
                onChange={(e) =>
                  onGradientChange({
                    ...currentGradient,
                    direction: currentGradient.direction || "to right",
                    color2: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Color 3 (Opt)
              </label>
              <div className="flex items-center">
                <input
                  type="color"
                  className="flex-1 h-8 p-0.5 border border-gray-300 rounded-l cursor-pointer"
                  value={currentGradient.color3 || "#000000"}
                  onChange={(e) =>
                    onGradientChange({
                      ...currentGradient,
                      direction: currentGradient.direction || "to right",
                      color3: e.target.value,
                    })
                  }
                  disabled={!currentGradient.color3}
                />
                <button
                  className={`px-2 h-8 rounded-r text-xs ${currentGradient.color3 ? "bg-red-100 text-red-600 hover:bg-red-200" : "bg-green-100 text-green-600 hover:bg-green-200"}`}
                  onClick={() =>
                    onGradientChange({
                      ...currentGradient,
                      direction: currentGradient.direction || "to right",
                      color3: currentGradient.color3 ? undefined : "#10b981",
                    })
                  }
                >
                  {currentGradient.color3 ? "X" : "+"}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Color 4 (Opt)
              </label>
              <div className="flex items-center">
                <input
                  type="color"
                  className="flex-1 h-8 p-0.5 border border-gray-300 rounded-l cursor-pointer"
                  value={currentGradient.color4 || "#000000"}
                  onChange={(e) =>
                    onGradientChange({
                      ...currentGradient,
                      direction: currentGradient.direction || "to right",
                      color4: e.target.value,
                    })
                  }
                  disabled={!currentGradient.color4}
                />
                <button
                  className={`px-2 h-8 rounded-r text-xs ${currentGradient.color4 ? "bg-red-100 text-red-600 hover:bg-red-200" : "bg-green-100 text-green-600 hover:bg-green-200"}`}
                  onClick={() =>
                    onGradientChange({
                      ...currentGradient,
                      direction: currentGradient.direction || "to right",
                      color4: currentGradient.color4 ? undefined : "#f59e0b",
                    })
                  }
                >
                  {currentGradient.color4 ? "X" : "+"}
                </button>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">
              Direction
            </label>
            <select
              className="w-full border border-gray-300 rounded p-1 text-xs"
              value={currentGradient.direction || "to right"}
              onChange={(e) =>
                onGradientChange({
                  ...currentGradient,
                  direction: e.target.value,
                })
              }
            >
              <option value="to right">Left to Right</option>
              <option value="to bottom">Top to Bottom</option>
              <option value="135deg">Diagonal (TL to BR)</option>
              <option value="45deg">Diagonal (BL to TR)</option>
              {showRadial && <option value="circle">Radial</option>}
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

interface SidebarProps {
  selectedNodes: AppNode[];
  selectedEdges: AppEdge[];
  setNodes: React.Dispatch<React.SetStateAction<AppNode[]>>;
  setEdges: React.Dispatch<React.SetStateAction<AppEdge[]>>;
  canvasSettings: any;
  setCanvasSettings: React.Dispatch<React.SetStateAction<any>>;
}

export function Sidebar({
  selectedNodes,
  selectedEdges,
  setNodes,
  setEdges,
  canvasSettings,
  setCanvasSettings,
}: SidebarProps) {
  const { t } = useAppContext();
  const selectedNode = selectedNodes[0];
  const selectedEdge = selectedEdges[0];

  const updateNodeData = (id: string, newData: any) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          return { ...node, data: { ...node.data, ...newData } };
        }
        return node;
      }),
    );
  };

  const updateEdgeData = (id: string, newProps: any) => {
    setEdges((eds) =>
      eds.map((edge) => {
        if (edge.id === id) {
          return { ...edge, ...newProps };
        }
        return edge;
      }),
    );
  };

  if (!selectedNode && !selectedEdge) {
    return (
      <div className="w-80 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 h-full p-6 flex flex-col pt-12 shadow-sm z-10 transition-colors">
        <div className="flex flex-col items-center justify-center text-center text-gray-500 dark:text-gray-400 mb-8">
          <Settings2
            size={48}
            className="mb-4 text-gray-300 dark:text-gray-600"
          />
          <p>{t("sidebar.select")}</p>
        </div>

        <div className="mt-8 space-y-4 pt-6 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase mb-4">
            {t("sidebar.title.canvas")}
          </h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t("sidebar.bgPattern")}
            </label>
            <select
              className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 dark:text-gray-200 rounded-md p-2 text-sm"
              value={canvasSettings.bgVariant}
              onChange={(e) =>
                setCanvasSettings({
                  ...canvasSettings,
                  bgVariant: e.target.value,
                })
              }
            >
              <option value="dots">{t("sidebar.bg.dots")}</option>
              <option value="lines">{t("sidebar.bg.lines")}</option>
              <option value="cross">{t("sidebar.bg.cross")}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t("sidebar.gridSize")}
            </label>
            <input
              type="number"
              className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 dark:text-gray-200 rounded-md p-2 text-sm"
              value={canvasSettings.gap}
              onChange={(e) =>
                setCanvasSettings({
                  ...canvasSettings,
                  gap: Number(e.target.value),
                })
              }
            />
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              className="w-4 h-4 text-blue-600 border-gray-300 dark:border-gray-600 rounded"
              checked={canvasSettings.snapToGrid}
              onChange={(e) =>
                setCanvasSettings({
                  ...canvasSettings,
                  snapToGrid: e.target.checked,
                })
              }
              id="snap-to-grid"
            />
            <label
              htmlFor="snap-to-grid"
              className="ml-2 text-sm text-gray-700 dark:text-gray-300"
            >
              {t("sidebar.snapToGrid")}
            </label>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 h-full flex flex-col p-6 shadow-sm overflow-y-auto z-10 relative transition-colors">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-6 flex items-center">
        <Settings2 size={20} className="mr-2" />
        Properties
      </h2>

      {selectedNode && selectedNode.type === "textNode" && (
        <div className="space-y-4 text-gray-800 dark:text-gray-200">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t("sidebar.text")}
            </label>
            <textarea
              className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-sm min-h-[100px]"
              value={(selectedNode.data as TextNodeData).text}
              onChange={(e) =>
                updateNodeData(selectedNode.id, { text: e.target.value })
              }
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t("sidebar.fontSize")}
            </label>
            <input
              type="number"
              className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-sm"
              value={(selectedNode.data as TextNodeData).fontSize}
              onChange={(e) =>
                updateNodeData(selectedNode.id, {
                  fontSize: Number(e.target.value),
                })
              }
            />
          </div>
          <ColorOrGradientPicker
            label={t("sidebar.color")}
            colorValue={(selectedNode.data as TextNodeData).color}
            onColorChange={(val) =>
              updateNodeData(selectedNode.id, { color: val })
            }
            gradientValue={(selectedNode.data as TextNodeData).textGradient}
            onGradientChange={(val) =>
              updateNodeData(selectedNode.id, { textGradient: val })
            }
            showRadial={true}
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t("sidebar.fontWeight")}
            </label>
            <select
              className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-sm"
              value={(selectedNode.data as TextNodeData).fontWeight}
              onChange={(e) =>
                updateNodeData(selectedNode.id, { fontWeight: e.target.value })
              }
            >
              <option value="normal">Normal</option>
              <option value="bold">Bold</option>
            </select>
          </div>
        </div>
      )}

      {selectedNode && selectedNode.type === "imageNode" && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image URL
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={(selectedNode.data as ImageNodeData).url}
              onChange={(e) =>
                updateNodeData(selectedNode.id, { url: e.target.value })
              }
            />
          </div>
          <div className="flex space-x-2">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Width
              </label>
              <input
                type="number"
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
                value={(selectedNode.data as ImageNodeData).width}
                onChange={(e) =>
                  updateNodeData(selectedNode.id, {
                    width: Number(e.target.value),
                  })
                }
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Height
              </label>
              <input
                type="number"
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
                value={(selectedNode.data as ImageNodeData).height}
                onChange={(e) =>
                  updateNodeData(selectedNode.id, {
                    height: Number(e.target.value),
                  })
                }
              />
            </div>
          </div>
        </div>
      )}

      {selectedNode && selectedNode.type === "chartNode" && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Chart Type
            </label>
            <select
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={(selectedNode.data as ChartNodeData).type}
              onChange={(e) =>
                updateNodeData(selectedNode.id, { type: e.target.value })
              }
            >
              <option value="bar">Bar Chart</option>
              <option value="line">Line Chart</option>
              <option value="area">Area Chart</option>
              <option value="pie">Pie Chart</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={(selectedNode.data as ChartNodeData).title || ""}
              onChange={(e) =>
                updateNodeData(selectedNode.id, { title: e.target.value })
              }
              placeholder="e.g. Monthly Revenue"
            />
          </div>
          <div className="flex items-center mt-2">
            <input
              type="checkbox"
              className="w-4 h-4 text-blue-600 border-gray-300 rounded"
              checked={(selectedNode.data as ChartNodeData).showLegend || false}
              onChange={(e) =>
                updateNodeData(selectedNode.id, {
                  showLegend: e.target.checked,
                })
              }
              id="show-legend-checkbox"
            />
            <label
              htmlFor="show-legend-checkbox"
              className="ml-2 text-sm text-gray-700"
            >
              Show Legend
            </label>
          </div>
          <div className="flex space-x-2">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Width
              </label>
              <input
                type="number"
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
                value={(selectedNode.data as ChartNodeData).width || 300}
                onChange={(e) =>
                  updateNodeData(selectedNode.id, {
                    width: Number(e.target.value),
                  })
                }
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Height
              </label>
              <input
                type="number"
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
                value={(selectedNode.data as ChartNodeData).height || 200}
                onChange={(e) =>
                  updateNodeData(selectedNode.id, {
                    height: Number(e.target.value),
                  })
                }
              />
            </div>
          </div>
          <ColorOrGradientPicker
            label="Theme Color"
            colorValue={(selectedNode.data as ChartNodeData).color || "#3b82f6"}
            onColorChange={(val) =>
              updateNodeData(selectedNode.id, { color: val })
            }
            gradientValue={(selectedNode.data as ChartNodeData).chartGradient}
            onGradientChange={(val) =>
              updateNodeData(selectedNode.id, { chartGradient: val })
            }
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Data (JSON Format)
            </label>
            <textarea
              className="w-full border border-gray-300 rounded-md p-2 text-sm min-h-[150px] font-mono"
              value={JSON.stringify(
                (selectedNode.data as ChartNodeData).data,
                null,
                2,
              )}
              onChange={(e) => {
                try {
                  const parsed = JSON.parse(e.target.value);
                  if (Array.isArray(parsed)) {
                    updateNodeData(selectedNode.id, { data: parsed });
                  }
                } catch (err) {
                  // Ignore invalid JSON while typing
                }
              }}
            />
          </div>
        </div>
      )}

      {selectedNode && selectedNode.type === "shapeNode" && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Shape Type
            </label>
            <select
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={(selectedNode.data as any).shape || "rectangle"}
              onChange={(e) =>
                updateNodeData(selectedNode.id, { shape: e.target.value })
              }
            >
              <option value="rectangle">Rectangle</option>
              <option value="rounded">Rounded Rectangle</option>
              <option value="circle">Circle</option>
              <option value="diamond">Diamond</option>
              <option value="hexagon">Hexagon</option>
              <option value="triangle">Triangle</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Text Content
            </label>
            <textarea
              className="w-full border border-gray-300 rounded-md p-2 text-sm min-h-[60px]"
              value={(selectedNode.data as any).text}
              onChange={(e) =>
                updateNodeData(selectedNode.id, { text: e.target.value })
              }
            />
          </div>
          <div className="flex space-x-2">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Width
              </label>
              <input
                type="number"
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
                value={(selectedNode.data as any).width || 120}
                onChange={(e) =>
                  updateNodeData(selectedNode.id, {
                    width: Number(e.target.value),
                  })
                }
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Height
              </label>
              <input
                type="number"
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
                value={(selectedNode.data as any).height || 120}
                onChange={(e) =>
                  updateNodeData(selectedNode.id, {
                    height: Number(e.target.value),
                  })
                }
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Font Size
            </label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={(selectedNode.data as any).fontSize}
              onChange={(e) =>
                updateNodeData(selectedNode.id, {
                  fontSize: Number(e.target.value),
                })
              }
            />
          </div>
          <ColorOrGradientPicker
            label="Text Color"
            colorValue={(selectedNode.data as any).color}
            onColorChange={(val) =>
              updateNodeData(selectedNode.id, { color: val })
            }
            gradientValue={(selectedNode.data as any).textGradient}
            onGradientChange={(val) =>
              updateNodeData(selectedNode.id, { textGradient: val })
            }
            showRadial={true}
          />
        </div>
      )}

      {selectedNode && selectedNode.type === "iconNode" && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Icon Name
            </label>
            <select
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={(selectedNode.data as any).iconName || "Server"}
              onChange={(e) =>
                updateNodeData(selectedNode.id, { iconName: e.target.value })
              }
            >
              <option value="Server">Server</option>
              <option value="Database">Database</option>
              <option value="Cloud">Cloud</option>
              <option value="User">User</option>
              <option value="Users">Users</option>
              <option value="Settings">Settings</option>
              <option value="Shield">Shield</option>
              <option value="Globe">Globe</option>
              <option value="Zap">Zap</option>
              <option value="Mail">Mail</option>
              <option value="MessageSquare">MessageSquare</option>
              <option value="Phone">Phone</option>
              <option value="Smartphone">Smartphone</option>
              <option value="Laptop">Laptop</option>
              <option value="Cpu">CPU</option>
              <option value="HardDrive">Hard Drive</option>
              <option value="Wifi">WiFi</option>
              <option value="Play">Play</option>
              <option value="Check">Check</option>
              <option value="X">X (Close)</option>
              <option value="Star">Star</option>
              <option value="Heart">Heart</option>
              <option value="Activity">Activity</option>
              <option value="Terminal">Terminal</option>
              <option value="Code">Code</option>
              <option value="Folder">Folder</option>
              <option value="FileText">FileText</option>
              <option value="Key">Key</option>
              <option value="Lock">Lock</option>
              <option value="Unlock">Unlock</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Icon Size
            </label>
            <input
              type="number"
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={(selectedNode.data as any).iconSize || 32}
              onChange={(e) =>
                updateNodeData(selectedNode.id, {
                  iconSize: Number(e.target.value),
                })
              }
            />
          </div>
          <ColorOrGradientPicker
            label="Icon Color"
            colorValue={(selectedNode.data as any).color}
            onColorChange={(val) =>
              updateNodeData(selectedNode.id, { color: val })
            }
            gradientValue={(selectedNode.data as any).iconGradient}
            onGradientChange={(val) =>
              updateNodeData(selectedNode.id, { iconGradient: val })
            }
            showRadial={true}
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Animation
            </label>
            <select
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={(selectedNode.data as any).animation || "none"}
              onChange={(e) =>
                updateNodeData(selectedNode.id, { animation: e.target.value })
              }
            >
              <option value="none">None</option>
              <option value="spin">Spin</option>
              <option value="spin-slow">Spin Slow</option>
              <option value="pulse">Pulse</option>
              <option value="pulse-glow">Pulse Glow</option>
              <option value="ping">Ping</option>
              <option value="bounce">Bounce</option>
              <option value="bounce-soft">Bounce Soft</option>
              <option value="float">Float</option>
              <option value="wiggle">Wiggle</option>
              <option value="heartbeat">Heartbeat</option>
            </select>
          </div>
        </div>
      )}

      {selectedNode && (
        <div className="space-y-4 text-gray-800 dark:text-gray-200 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase mb-4">
            {t("sidebar.styling")}
          </h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t("sidebar.borderRadius")}
            </label>
            <input
              type="number"
              min="0"
              max="50"
              className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-sm"
              value={(selectedNode.data as any).borderRadius ?? 6}
              onChange={(e) =>
                updateNodeData(selectedNode.id, {
                  borderRadius: Number(e.target.value),
                })
              }
            />
          </div>
          <div className="mb-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Border Width
            </label>
            <input
              type="number"
              min="0"
              max="10"
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={(selectedNode.data as any).borderWidth ?? 2}
              onChange={(e) =>
                updateNodeData(selectedNode.id, {
                  borderWidth: Number(e.target.value),
                })
              }
            />
          </div>
          <ColorOrGradientPicker
            label="Border Color"
            colorValue={(selectedNode.data as any).borderColor || "#e5e7eb"}
            onColorChange={(val) =>
              updateNodeData(selectedNode.id, { borderColor: val })
            }
            gradientValue={(selectedNode.data as any).borderGradient}
            onGradientChange={(val) =>
              updateNodeData(selectedNode.id, { borderGradient: val })
            }
            showRadial={true}
          />
          <ColorOrGradientPicker
            label="Background"
            colorValue={(selectedNode.data as any).backgroundColor || "#ffffff"}
            onColorChange={(val) =>
              updateNodeData(selectedNode.id, { backgroundColor: val })
            }
            gradientValue={(selectedNode.data as any).gradient}
            onGradientChange={(val) =>
              updateNodeData(selectedNode.id, { gradient: val })
            }
            showRadial={true}
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Drop Shadow
            </label>
            <select
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={
                (selectedNode.data as any).boxShadow ||
                "0 1px 2px 0 rgb(0 0 0 / 0.05)"
              }
              onChange={(e) =>
                updateNodeData(selectedNode.id, { boxShadow: e.target.value })
              }
            >
              <option value="none">None</option>
              <option value="0 1px 2px 0 rgb(0 0 0 / 0.05)">Small</option>
              <option value="0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)">
                Medium
              </option>
              <option value="0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)">
                Large
              </option>
              <option value="0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)">
                Extra Large
              </option>
              <option value="0 0 10px 2px rgba(59, 130, 246, 0.5)">
                Blue Glow
              </option>
              <option value="0 0 10px 2px rgba(16, 185, 129, 0.5)">
                Green Glow
              </option>
            </select>
          </div>
        </div>
      )}

      {selectedEdge && (
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-600 uppercase mb-4 mt-2">
            Arrow Type & Line
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Start Marker
              </label>
              <select
                className="w-full border border-gray-300 rounded p-1 text-xs"
                value={(selectedEdge.markerStart as any)?.type || "none"}
                onChange={(e) => {
                  const val = e.target.value;
                  const color =
                    typeof selectedEdge.style?.stroke === "string" &&
                    !selectedEdge.style?.stroke.startsWith("url")
                      ? selectedEdge.style.stroke
                      : selectedEdge.data?.color || "#9ca3af";
                  const thickness = selectedEdge.style?.strokeWidth || 2;

                  if (val === "none") {
                    updateEdgeData(selectedEdge.id, { markerStart: undefined });
                  } else {
                    updateEdgeData(selectedEdge.id, {
                      markerStart: {
                        type: val,
                        color: color,
                        width: 10 + 5 * Number(thickness),
                        height: 10 + 5 * Number(thickness),
                      },
                    });
                  }
                }}
              >
                <option value="none">None</option>
                <option value={MarkerType.Arrow}>Arrow</option>
                <option value={MarkerType.ArrowClosed}>Closed Arrow</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                End Marker
              </label>
              <select
                className="w-full border border-gray-300 rounded p-1 text-xs"
                value={(selectedEdge.markerEnd as any)?.type || "none"}
                onChange={(e) => {
                  const val = e.target.value;
                  const color =
                    typeof selectedEdge.style?.stroke === "string" &&
                    !selectedEdge.style?.stroke.startsWith("url")
                      ? selectedEdge.style.stroke
                      : selectedEdge.data?.color || "#9ca3af";
                  const thickness = selectedEdge.style?.strokeWidth || 2;
                  const gradientEnabled = selectedEdge.data?.gradient?.enabled;
                  const endColor = gradientEnabled
                    ? selectedEdge.data?.gradient?.color2
                    : color;

                  if (val === "none") {
                    updateEdgeData(selectedEdge.id, { markerEnd: undefined });
                  } else {
                    updateEdgeData(selectedEdge.id, {
                      markerEnd: {
                        type: val,
                        color: endColor,
                        width: 10 + 5 * Number(thickness),
                        height: 10 + 5 * Number(thickness),
                      },
                    });
                  }
                }}
              >
                <option value="none">None</option>
                <option value={MarkerType.Arrow}>Arrow</option>
                <option value={MarkerType.ArrowClosed}>Closed Arrow</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Path Type
            </label>
            <select
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={selectedEdge.type || "default"}
              onChange={(e) =>
                updateEdgeData(selectedEdge.id, { type: e.target.value })
              }
            >
              <option value="default">Bezier Curve</option>
              <option value="straight">Straight Line</option>
              <option value="step">Step Line</option>
              <option value="smoothstep">Smooth Step</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Line Style
            </label>
            <select
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={selectedEdge.style?.strokeDasharray || "default"}
              onChange={(e) => {
                const newStyle = { ...selectedEdge.style };
                if (e.target.value === "default") {
                  delete newStyle.strokeDasharray;
                } else {
                  newStyle.strokeDasharray = e.target.value;
                }
                updateEdgeData(selectedEdge.id, { style: newStyle });
              }}
            >
              <option value="default">Default / Solid</option>
              <option value="5,5">Dashed</option>
              <option value="2,2">Dotted</option>
            </select>
          </div>
          <ColorOrGradientPicker
            label="Edge Fill Color"
            colorValue={
              typeof selectedEdge.style?.stroke === "string" &&
              !selectedEdge.style?.stroke.startsWith("url")
                ? selectedEdge.style.stroke
                : selectedEdge.data?.color || "#9ca3af"
            }
            onColorChange={(val) => {
              updateEdgeData(selectedEdge.id, {
                data: { ...selectedEdge.data, color: val },
                style: { ...selectedEdge.style, stroke: val },
                markerEnd: {
                  ...(typeof selectedEdge.markerEnd === "object"
                    ? selectedEdge.markerEnd
                    : {}),
                  color: val,
                },
              });
            }}
            gradientValue={selectedEdge.data?.gradient}
            onGradientChange={(val) => {
              const newData = { ...selectedEdge.data, gradient: val };
              updateEdgeData(selectedEdge.id, {
                data: newData,
                style: {
                  ...selectedEdge.style,
                  stroke: val?.enabled
                    ? `url(#edge-gradient-${selectedEdge.id})`
                    : newData.color || "#9ca3af",
                },
                markerEnd: {
                  ...(typeof selectedEdge.markerEnd === "object"
                    ? selectedEdge.markerEnd
                    : {}),
                  color: val?.enabled ? val.color2 : newData.color || "#9ca3af",
                },
              });
            }}
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Thickness
            </label>
            <input
              type="number"
              min="1"
              max="10"
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={selectedEdge.style?.strokeWidth || 2}
              onChange={(e) =>
                updateEdgeData(selectedEdge.id, {
                  style: {
                    ...selectedEdge.style,
                    strokeWidth: Number(e.target.value),
                  },
                  markerEnd: {
                    ...(typeof selectedEdge.markerEnd === "object"
                      ? selectedEdge.markerEnd
                      : {}),
                    width: 10 + 5 * Number(e.target.value),
                    height: 10 + 5 * Number(e.target.value),
                  },
                })
              }
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Animated (Flowing)
            </label>
            <div className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600 border-gray-300 rounded"
                checked={selectedEdge.animated || false}
                onChange={(e) => {
                  const isChecked = e.target.checked;
                  updateEdgeData(selectedEdge.id, {
                    animated: isChecked,
                    className:
                      isChecked && !selectedEdge.className
                        ? "animated-fast"
                        : isChecked
                          ? selectedEdge.className
                          : undefined,
                  });
                }}
              />
              <span className="ml-2 text-sm text-gray-600">Yes</span>
            </div>
          </div>
          {selectedEdge.animated && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Animation Style
              </label>
              <select
                className="w-full border border-gray-300 rounded-md p-2 text-sm"
                value={selectedEdge.className || "default"}
                onChange={(e) =>
                  updateEdgeData(selectedEdge.id, {
                    className:
                      e.target.value === "default" ? undefined : e.target.value,
                  })
                }
              >
                <option value="default">Normal Speed</option>
                <option value="animated-fast">Fast</option>
                <option value="animated-slow">Slow</option>
                <option value="animated-reverse">Reverse</option>
                <option value="animated-pulse">Pulse</option>
              </select>
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Label Text
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md p-2 text-sm"
              value={(selectedEdge.label as string) || ""}
              onChange={(e) =>
                updateEdgeData(selectedEdge.id, {
                  label: e.target.value,
                  labelStyle: {
                    ...((selectedEdge.labelStyle || {}) as any),
                    fill:
                      ((selectedEdge.labelStyle || {}) as any).fill ||
                      "#374151",
                    fontSize:
                      ((selectedEdge.labelStyle || {}) as any).fontSize || 12,
                    fontWeight: 600,
                  },
                  labelBgStyle: {
                    ...((selectedEdge.labelBgStyle || {}) as any),
                    fill:
                      ((selectedEdge.labelBgStyle || {}) as any).fill ||
                      "#ffffff",
                  },
                  labelBgPadding: [8, 4],
                  labelBgBorderRadius: 4,
                })
              }
              placeholder="e.g. relates to"
            />
          </div>
          {selectedEdge.label && (
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Text Color
                </label>
                <input
                  type="color"
                  className="w-full h-8 p-0.5 border border-gray-300 rounded cursor-pointer"
                  value={
                    ((selectedEdge.labelStyle || {}) as any).fill || "#374151"
                  }
                  onChange={(e) =>
                    updateEdgeData(selectedEdge.id, {
                      labelStyle: {
                        ...((selectedEdge.labelStyle || {}) as any),
                        fill: e.target.value,
                      },
                    })
                  }
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Bg Color
                </label>
                <input
                  type="color"
                  className="w-full h-8 p-0.5 border border-gray-300 rounded cursor-pointer"
                  value={
                    ((selectedEdge.labelBgStyle || {}) as any).fill || "#ffffff"
                  }
                  onChange={(e) =>
                    updateEdgeData(selectedEdge.id, {
                      labelBgStyle: {
                        ...((selectedEdge.labelBgStyle || {}) as any),
                        fill: e.target.value,
                      },
                    })
                  }
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Font Size
                </label>
                <input
                  type="number"
                  min="8"
                  max="40"
                  className="w-full border border-gray-300 rounded p-1 text-xs"
                  value={
                    ((selectedEdge.labelStyle || {}) as any).fontSize || 12
                  }
                  onChange={(e) =>
                    updateEdgeData(selectedEdge.id, {
                      labelStyle: {
                        ...((selectedEdge.labelStyle || {}) as any),
                        fontSize: Number(e.target.value),
                      },
                    })
                  }
                />
              </div>
            </div>
          )}
        </div>
      )}

      {(selectedNode || selectedEdge) && (
        <div className="mt-8 pt-4 border-t border-gray-200">
          <button
            className="w-full py-2 bg-red-50 text-red-600 rounded-md text-sm font-medium hover:bg-red-100 transition"
            onClick={() => {
              if (selectedNode) {
                setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id));
              } else if (selectedEdge) {
                setEdges((eds) => eds.filter((e) => e.id !== selectedEdge.id));
              }
            }}
          >
            Delete Selected
          </button>
        </div>
      )}
    </div>
  );
}
