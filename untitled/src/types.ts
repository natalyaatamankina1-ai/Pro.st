import { Node, Edge } from "@xyflow/react";

export type NodeTypes =
  | "textNode"
  | "imageNode"
  | "chartNode"
  | "shapeNode"
  | "iconNode";

export type GradientConfig = {
  enabled: boolean;
  color1: string;
  color2: string;
  color3?: string;
  color4?: string;
  direction: string;
};

export type ShapeType =
  | "rectangle"
  | "rounded"
  | "circle"
  | "diamond"
  | "hexagon"
  | "triangle";

export type ShapeNodeData = {
  shape: ShapeType;
  text: string;
  fontSize: number;
  color: string;
  textGradient?: GradientConfig;
  width?: number;
  height?: number;
  backgroundColor: string;
  gradient?: GradientConfig;
  fontWeight: "normal" | "bold";
  borderWidth?: number;
  borderColor?: string;
  borderGradient?: GradientConfig;
  boxShadow?: string;
};

export type IconNodeData = {
  iconName: string;
  iconSize: number;
  color: string;
  iconGradient?: GradientConfig;
  backgroundColor: string;
  gradient?: GradientConfig;
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: string;
  borderGradient?: GradientConfig;
  boxShadow?: string;
  animation?:
    | "none"
    | "spin"
    | "spin-slow"
    | "pulse"
    | "pulse-glow"
    | "bounce"
    | "bounce-soft"
    | "ping"
    | "float"
    | "wiggle"
    | "heartbeat";
};

export type TextNodeData = {
  text: string;
  fontSize: number;
  color: string;
  textGradient?: GradientConfig;
  backgroundColor: string;
  gradient?: GradientConfig;
  fontWeight: "normal" | "bold";
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: string;
  borderGradient?: GradientConfig;
};

export type ImageNodeData = {
  url: string;
  width: number;
  height: number;
  backgroundColor?: string;
  gradient?: GradientConfig;
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: string;
  borderGradient?: GradientConfig;
};

export type ChartNodeData = {
  type: "bar" | "line" | "area" | "pie";
  title?: string;
  data: Array<{ name: string; value: number }>;
  color: string;
  chartGradient?: GradientConfig;
  showLegend?: boolean;
  width?: number;
  height?: number;
  backgroundColor?: string;
  gradient?: GradientConfig;
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: string;
  borderGradient?: GradientConfig;
};

export type CustomNodeData =
  | TextNodeData
  | ImageNodeData
  | ChartNodeData
  | ShapeNodeData
  | IconNodeData;

export type EdgeData = {
  color?: string;
  gradient?: GradientConfig;
};

export type AppNode = Node<CustomNodeData, NodeTypes>;
export type AppEdge = Edge<EdgeData>;
