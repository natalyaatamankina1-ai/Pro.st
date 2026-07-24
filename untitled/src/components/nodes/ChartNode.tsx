import { memo } from "react";
import { Handle, Position, NodeProps, Node } from "@xyflow/react";
import { ChartNodeData } from "../../types";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { getGradientString, getNodeStyle } from "../../utils";

const PIE_COLORS = [
  "#3b82f6",
  "#ef4444",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#06b6d4",
  "#f97316",
];

export const ChartNode = memo(
  ({ id, data, selected }: NodeProps<Node<ChartNodeData>>) => {
    const width = data.width || 300;
    const height = data.height || 200;

    const gradientId = `chart-gradient-${id}`;
    let x1 = "0%",
      y1 = "0%",
      x2 = "100%",
      y2 = "0%";
    if (data.chartGradient?.direction === "to bottom") {
      x2 = "0%";
      y2 = "100%";
    } else if (data.chartGradient?.direction === "135deg") {
      x2 = "100%";
      y2 = "100%";
    } else if (data.chartGradient?.direction === "45deg") {
      y1 = "100%";
      y2 = "0%";
      x1 = "0%";
      x2 = "100%";
    }

    const chartGradientColors: string[] = [];
    if (data.chartGradient?.enabled) {
      chartGradientColors.push(data.chartGradient.color1);
      chartGradientColors.push(data.chartGradient.color2);
      if (data.chartGradient.color3)
        chartGradientColors.push(data.chartGradient.color3);
      if (data.chartGradient.color4)
        chartGradientColors.push(data.chartGradient.color4);
    }

    const gradientDef = data.chartGradient?.enabled ? (
      <defs>
        <linearGradient id={gradientId} x1={x1} y1={y1} x2={x2} y2={y2}>
          {chartGradientColors.map((color, index) => (
            <stop
              key={index}
              offset={`${(index / Math.max(1, chartGradientColors.length - 1)) * 100}%`}
              stopColor={color}
            />
          ))}
        </linearGradient>
      </defs>
    ) : null;

    const fillOrStroke = data.chartGradient?.enabled
      ? `url(#${gradientId})`
      : data.color || "#3b82f6";

    const renderChart = () => {
      switch (data.type) {
        case "area":
          return (
            <AreaChart data={data.data}>
              {gradientDef}
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              {data.showLegend && <Legend />}
              <Area
                type="monotone"
                dataKey="value"
                stroke={fillOrStroke}
                fill={fillOrStroke}
                fillOpacity={0.6}
              />
            </AreaChart>
          );
        case "pie":
          return (
            <PieChart>
              {gradientDef}
              <Tooltip />
              {data.showLegend && <Legend />}
              <Pie
                data={data.data}
                cx="50%"
                cy="50%"
                outerRadius={Math.min(width, height) / 2 - 30}
                dataKey="value"
                nameKey="name"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {data.data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      data.chartGradient?.enabled
                        ? `url(#${gradientId})`
                        : data.color
                          ? index === 0
                            ? data.color
                            : PIE_COLORS[index % PIE_COLORS.length]
                          : PIE_COLORS[index % PIE_COLORS.length]
                    }
                  />
                ))}
              </Pie>
            </PieChart>
          );
        case "line":
          return (
            <LineChart data={data.data}>
              {gradientDef}
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              {data.showLegend && <Legend />}
              <Line
                type="monotone"
                dataKey="value"
                stroke={fillOrStroke}
                strokeWidth={3}
              />
            </LineChart>
          );
        case "bar":
        default:
          return (
            <BarChart data={data.data}>
              {gradientDef}
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              {data.showLegend && <Legend />}
              <Bar dataKey="value" fill={fillOrStroke} radius={[4, 4, 0, 0]} />
            </BarChart>
          );
      }
    };

    return (
      <div
        className={`relative p-4 shadow-sm flex flex-col ${
          selected ? "ring-2 ring-primary ring-blue-500 ring-offset-2" : ""
        }`}
        style={{
          width,
          height,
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

        {data.title && (
          <div className="text-center font-medium text-gray-700 mb-2 whitespace-nowrap overflow-hidden text-ellipsis">
            {data.title}
          </div>
        )}

        <div className="w-full flex-1 pointer-events-none min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        </div>
      </div>
    );
  },
);
