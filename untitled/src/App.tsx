import { useState, useCallback, useEffect } from "react";
import {
  ReactFlow,
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  NodeChange,
  EdgeChange,
  Connection,
  Edge,
  ReactFlowProvider,
  MarkerType,
  ConnectionMode,
  BackgroundVariant,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { TextNode } from "./components/nodes/TextNode";
import { ImageNode } from "./components/nodes/ImageNode";
import { ChartNode } from "./components/nodes/ChartNode";
import { ShapeNode } from "./components/nodes/ShapeNode";
import { IconNode } from "./components/nodes/IconNode";
import { Toolbar } from "./components/Toolbar";
import { Sidebar } from "./components/Sidebar";
import { ExportOverlay } from "./components/ExportOverlay";
import { ChatWidget } from "./components/ChatWidget";
import { AppNode, AppEdge } from "./types";
import { v4 as uuidv4 } from "uuid";

const nodeTypes = {
  textNode: TextNode,
  imageNode: ImageNode,
  chartNode: ChartNode,
  shapeNode: ShapeNode,
  iconNode: IconNode,
};

const defaultEdgeOptions = {
  markerEnd: {
    type: MarkerType.ArrowClosed,
    width: 20,
    height: 20,
    color: "#9ca3af",
  },
  style: { strokeWidth: 2, stroke: "#9ca3af" },
};

const STORAGE_KEY = "canvas-data";

import { AppProvider, useAppContext } from "./context/AppContext";

function FlowEditor() {
  const [nodes, setNodes] = useState<AppNode[]>([]);
  const [edges, setEdges] = useState<AppEdge[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [exportMode, setExportMode] = useState(false);
  const [currentSchemeId, setCurrentSchemeId] = useState<string | null>(null);
  const [isLoadingSchemes, setIsLoadingSchemes] = useState(false);
  const { theme, t } = useAppContext();
  const [canvasSettings, setCanvasSettings] = useState({
    bgVariant: BackgroundVariant.Dots,
    gap: 16,
    snapToGrid: true,
  });

  // Load initial data
  useEffect(() => {
    const initializeApp = async () => {
      try {
        let schemeId = localStorage.getItem("schemeId");
        if (schemeId) {
          const res = await fetch(`/api/schemes/${schemeId}`);
          if (res.ok) {
            const data = await res.json();
            setNodes(data.nodes || []);
            setEdges(data.edges || []);
            if (data.settings) setCanvasSettings(data.settings);
            setCurrentSchemeId(data.id);
            setIsLoaded(true);
            return;
          }
        }
        setIsLoaded(true);
      } catch (err) {
        console.error("Failed to load scheme:", err);
        setIsLoaded(true);
      }
    };
    initializeApp();
  }, []);

  // Auto-save function
  useEffect(() => {
    if (!isLoaded) return;

    // We only auto-save if there's actual data to prevent saving empty default initially
    if (nodes.length === 0 && edges.length === 0 && !currentSchemeId) return;

    const timeoutId = setTimeout(async () => {
      try {
        const idToSave = currentSchemeId || uuidv4();
        const res = await fetch("/api/schemes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: idToSave,
            name: "Auto-saved Scheme",
            nodes,
            edges,
            settings: canvasSettings,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.id !== currentSchemeId) {
            setCurrentSchemeId(data.id);
            localStorage.setItem("schemeId", data.id);
          }
        }
      } catch (err) {
        console.error("Auto-save failed:", err);
      }
    }, 1000); // 1s debounce

    return () => clearTimeout(timeoutId);
  }, [nodes, edges, canvasSettings, isLoaded, currentSchemeId]);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) =>
      setNodes((nds) => applyNodeChanges(changes, nds)),
    [setNodes],
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) =>
      setEdges((eds) => applyEdgeChanges(changes, eds)),
    [setEdges],
  );

  const onConnect = useCallback(
    (connection: Connection) =>
      setEdges((eds) =>
        addEdge(
          {
            ...connection,
            type: "default",
            style: { strokeWidth: 2, stroke: "#9ca3af" },
            markerEnd: {
              type: MarkerType.ArrowClosed,
              width: 20,
              height: 20,
              color: "#9ca3af",
            },
          } as Edge,
          eds,
        ),
      ),
    [setEdges],
  );

  const handleDelete = useCallback(() => {
    const hasSelectedNodes = nodes.some((n) => n.selected);
    const hasSelectedEdges = edges.some((e) => e.selected);

    if (hasSelectedNodes || hasSelectedEdges) {
      setNodes((nds) => nds.filter((n) => !n.selected));
      setEdges((eds) => eds.filter((e) => !e.selected));
    } else {
      if (window.confirm("Are you sure you want to clear the entire canvas?")) {
        setNodes([]);
        setEdges([]);
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, [nodes, edges, setNodes, setEdges]);

  // We need to determine which node/edge is currently selected
  const selectedNodes = nodes.filter((n) => n.selected);
  const selectedEdges = edges.filter((e) => e.selected);

  if (!isLoaded) {
    return (
      <div className="flex w-screen h-screen items-center justify-center bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
        {t("app.loading")}
      </div>
    );
  }

  return (
    <div
      className={`flex w-screen h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden font-sans ${theme === "dark" ? "dark" : ""}`}
    >
      <div className="flex-1 relative">
        <Toolbar
          setNodes={setNodes}
          handleDelete={handleDelete}
          onExportClick={() => setExportMode(true)}
        />

        {exportMode && (
          <ExportOverlay
            onClose={() => setExportMode(false)}
            containerSelector=".react-flow"
          />
        )}

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          defaultEdgeOptions={defaultEdgeOptions}
          connectionMode={ConnectionMode.Loose}
          snapToGrid={canvasSettings.snapToGrid}
          snapGrid={[canvasSettings.gap, canvasSettings.gap]}
          fitView
          className={`bg-gray-50 bg-opacity-50 dark:bg-gray-900`}
        >
          <Background
            variant={canvasSettings.bgVariant}
            color={theme === "dark" ? "#444" : "#ccc"}
            gap={canvasSettings.gap}
          />
          <Controls className={theme === "dark" ? "dark-controls" : ""} />
          <svg style={{ position: "absolute", width: 0, height: 0 }}>
            <defs>
              {edges.map((e) => {
                if (!e.data?.gradient?.enabled) return null;
                let x1 = "0%",
                  y1 = "0%",
                  x2 = "100%",
                  y2 = "0%";
                const { direction, color1, color2, color3, color4 } =
                  e.data.gradient;
                if (direction === "to bottom") {
                  x2 = "0%";
                  y2 = "100%";
                } else if (direction === "135deg") {
                  x2 = "100%";
                  y2 = "100%";
                } else if (direction === "45deg") {
                  y1 = "100%";
                  y2 = "0%";
                  x1 = "0%";
                  x2 = "100%";
                }

                const edgeGradientColors: string[] = [];
                edgeGradientColors.push(color1);
                edgeGradientColors.push(color2);
                if (color3) edgeGradientColors.push(color3);
                if (color4) edgeGradientColors.push(color4);

                return (
                  <linearGradient
                    key={e.id}
                    id={`edge-gradient-${e.id}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                  >
                    {edgeGradientColors.map((color, index) => (
                      <stop
                        key={index}
                        offset={`${(index / Math.max(1, edgeGradientColors.length - 1)) * 100}%`}
                        stopColor={color}
                      />
                    ))}
                  </linearGradient>
                );
              })}
            </defs>
          </svg>
        </ReactFlow>
      </div>

      <Sidebar
        selectedNodes={selectedNodes}
        selectedEdges={selectedEdges}
        setNodes={setNodes}
        setEdges={setEdges}
        canvasSettings={canvasSettings}
        setCanvasSettings={setCanvasSettings}
      />
      <ChatWidget />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ReactFlowProvider>
        <FlowEditor />
      </ReactFlowProvider>
    </AppProvider>
  );
}
