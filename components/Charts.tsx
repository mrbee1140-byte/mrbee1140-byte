"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer, type PieLabelRenderProps,
} from "recharts";
import { monthlyData, categoryData } from "@/lib/mockData";

function formatBaht(value: number) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
  return value.toString();
}

export function MonthlyBarChart() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="font-semibold text-gray-700 mb-4">ยอดขอทุนรายเดือน (บาท)</h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={monthlyData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={formatBaht} tick={{ fontSize: 11 }} width={48} />
          <Tooltip
            formatter={(value, name) => [
              `฿${Number(value).toLocaleString("th-TH")}`,
              name === "amount" ? "ยอดขอ" : "อนุมัติแล้ว",
            ]}
          />
          <Legend formatter={(v) => (v === "amount" ? "ยอดขอ" : "อนุมัติแล้ว")} />
          <Bar dataKey="amount" fill="#6366f1" radius={[4, 4, 0, 0]} />
          <Bar dataKey="approved" fill="#22c55e" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

const RADIAN = Math.PI / 180;
function renderLabel(props: PieLabelRenderProps) {
  const { cx, cy, midAngle, innerRadius, outerRadius, percent } = props;
  if (
    cx === undefined || cy === undefined || midAngle === undefined ||
    innerRadius === undefined || outerRadius === undefined || percent === undefined
  ) return null;
  const r = Number(innerRadius) + (Number(outerRadius) - Number(innerRadius)) * 0.55;
  const x = Number(cx) + r * Math.cos(-Number(midAngle) * RADIAN);
  const y = Number(cy) + r * Math.sin(-Number(midAngle) * RADIAN);
  return Number(percent) > 0.07 ? (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${(Number(percent) * 100).toFixed(0)}%`}
    </text>
  ) : null;
}

export function CategoryPieChart() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="font-semibold text-gray-700 mb-4">สัดส่วนตามประเภทโครงการ</h3>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <ResponsiveContainer width={200} height={200}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              labelLine={false}
              label={renderLabel}
            >
              {categoryData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(v, name) => [String(v) + " โครงการ", String(name)]} />
          </PieChart>
        </ResponsiveContainer>
        <ul className="space-y-2 flex-1">
          {categoryData.map((d) => (
            <li key={d.name} className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
                <span className="text-gray-700">{d.name}</span>
              </span>
              <span className="text-gray-500 font-medium">฿{(d.amount / 1000000).toFixed(1)}M</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
