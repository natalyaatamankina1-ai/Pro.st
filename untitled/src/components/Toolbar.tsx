import React from "react";
import {
  Type,
  Image as ImageIcon,
  BarChart3,
  Trash2,
  Hexagon,
  Component,
  Camera,
  Moon,
  Sun,
} from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { AppNode } from "../types";
import { useAppContext } from "../context/AppContext";

interface ToolbarProps {
  setNodes: React.Dispatch<React.SetStateAction<AppNode[]>>;
  handleDelete: () => void;
  onExportClick: () => void;
}

export function Toolbar({
  setNodes,
  handleDelete,
  onExportClick,
}: ToolbarProps) {
  const { t, language, setLanguage, theme, setTheme } = useAppContext();

  const addTextNode = () => {
    const newNode: AppNode = {
      id: uuidv4(),
      type: "textNode",
      position: { x: Math.random() * 200 + 100, y: Math.random() * 200 + 100 },
      data: {
        text: t("toolbar.newText"),
        fontSize: 16,
        color: "#374151",
        backgroundColor: "#ffffff",
        fontWeight: "normal",
      },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const addImageNode = () => {
    const newNode: AppNode = {
      id: uuidv4(),
      type: "imageNode",
      position: { x: Math.random() * 200 + 100, y: Math.random() * 200 + 100 },
      data: {
        url: "https://images.unsplash.com/photo-1707343843437-caacff5cfa74?q=80&w=400&auto=format&fit=crop",
        width: 200,
        height: 200,
      },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const addChartNode = () => {
    const newNode: AppNode = {
      id: uuidv4(),
      type: "chartNode",
      position: { x: Math.random() * 200 + 100, y: Math.random() * 200 + 100 },
      data: {
        type: "bar",
        color: "#3b82f6",
        data: [
          { name: t("chart.jan"), value: 400 },
          { name: t("chart.feb"), value: 300 },
          { name: t("chart.mar"), value: 500 },
          { name: t("chart.apr"), value: 200 },
        ],
      },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const addShapeNode = () => {
    const newNode: AppNode = {
      id: uuidv4(),
      type: "shapeNode",
      position: { x: Math.random() * 200 + 100, y: Math.random() * 200 + 100 },
      data: {
        shape: "rounded",
        text: t("toolbar.concept"),
        width: 140,
        height: 60,
        fontSize: 16,
        color: "#ffffff",
        backgroundColor: "#ffffff",
        gradient: {
          enabled: true,
          color1: "#8b5cf6",
          color2: "#3b82f6",
          direction: "135deg",
        },
        fontWeight: "bold",
        borderWidth: 0,
        borderColor: "#e5e7eb",
        boxShadow:
          "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
      },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const addIconNode = () => {
    const newNode: AppNode = {
      id: uuidv4(),
      type: "iconNode",
      position: { x: Math.random() * 200 + 100, y: Math.random() * 200 + 100 },
      data: {
        iconName: "Server",
        iconSize: 32,
        color: "#3b82f6",
        backgroundColor: "#ffffff",
        borderWidth: 0,
        borderColor: "#e5e7eb",
        borderRadius: 12,
        boxShadow:
          "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
        iconGradient: {
          enabled: true,
          color1: "#3b82f6",
          color2: "#8b5cf6",
          direction: "to bottom",
        },
      },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm rounded-full px-4 py-2 flex items-center space-x-2 z-10 transition-colors">
      <button
        onClick={addTextNode}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors group relative"
        title={t("toolbar.addText")}
      >
        <Type
          size={20}
          className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white"
        />
      </button>

      <button
        onClick={addShapeNode}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors group relative"
        title={t("toolbar.addShape")}
      >
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300 text-[9px] font-bold px-1.5 py-0.5 rounded-full pointer-events-none">
          Beta
        </div>
        <Hexagon
          size={20}
          className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white"
        />
      </button>

      <button
        onClick={addIconNode}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors group relative"
        title={t("toolbar.addIcon")}
      >
        <Component
          size={20}
          className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white"
        />
      </button>

      <button
        onClick={addImageNode}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors group relative"
        title={t("toolbar.addImage")}
      >
        <ImageIcon
          size={20}
          className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white"
        />
      </button>

      <button
        onClick={addChartNode}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors group relative"
        title={t("toolbar.addChart")}
      >
        <BarChart3
          size={20}
          className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white"
        />
      </button>

      <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1"></div>

      <button
        onClick={onExportClick}
        className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full transition-colors group relative"
        title={t("toolbar.export")}
      >
        <Camera size={20} />
      </button>

      <button
        onClick={handleDelete}
        className="p-2 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-full transition-colors text-red-500 dark:text-red-400"
        title={t("toolbar.clear")}
      >
        <Trash2 size={20} />
      </button>

      <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1"></div>

      <button
        onClick={() => setLanguage(language === "en" ? "ru" : "en")}
        className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full transition-colors group relative font-medium text-sm"
        title={t("toolbar.switchLang")}
      >
        {t("toolbar.lang")}
      </button>

      <button
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full transition-colors group relative"
        title={
          theme === "light" ? t("toolbar.themeDark") : t("toolbar.themeLight")
        }
      >
        {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
      </button>
    </div>
  );
}
