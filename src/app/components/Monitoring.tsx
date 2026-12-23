import { useMemo, useState } from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";

interface Reading {
  date: Date;
  temperature: number;
  humidity: number;
  light: number;
  soilMoisture: number;
}

type Metric = Exclude<keyof Reading, "date">;
type TimeRange = "24h" | "7d" | "30d";

const rangeHours: Record<TimeRange, number> = { "24h": 24, "7d": 7 * 24, "30d": 30 * 24 };

// Demo hourly readings for 60 days: the longest range plus the period before it.
// Replace with real sensor history when it is available.
const generateReadings = (): Reading[] => {
  const hours = rangeHours["30d"] * 2;
  const end = new Date();
  end.setMinutes(0, 0, 0);
  return Array.from({ length: hours }, (_, index) => {
    const date = new Date(end.getTime() - (hours - 1 - index) * 3_600_000);
    const hour = date.getHours();
    const dayCycle = Math.sin(((hour - 9) / 24) * 2 * Math.PI); // peaks at 15:00
    const drift = Math.sin(index / 70); // slow change over several days
    return {
      date,
      temperature: 23.5 + dayCycle * 3 + drift * 1.5 + Math.random(),
      humidity: 64 - dayCycle * 9 - drift * 4 + Math.random() * 4,
      light: hour >= 6 && hour < 20 ? 70 + Math.random() * 20 : Math.random() * 10,
      soilMoisture: 56 + Math.cos(index / 40) * 7 + Math.random() * 3,
    };
  });
};

const readings = generateReadings();

const average = (items: Reading[], metric: Metric) =>
  items.reduce((sum, item) => sum + item[metric], 0) / items.length;

/** Average hours of light per day */
const lightHours = (items: Reading[]) =>
  items.filter((item) => item.light > 50).length / (items.length / 24);

const round = (value: number) => Math.round(value * 10) / 10;

const toPoint = (time: string, items: Reading[]) => ({
  time,
  temperature: round(average(items, "temperature")),
  humidity: round(average(items, "humidity")),
  light: round(average(items, "light")),
  soilMoisture: round(average(items, "soilMoisture")),
});

/** One point per hour for a day, one point per 24 hours for longer ranges */
const toChartData = (items: Reading[], range: TimeRange) => {
  if (range === "24h") {
    return items.map((item) => toPoint(`${item.date.getHours()}:00`, [item]));
  }
  return Array.from({ length: items.length / 24 }, (_, day) => {
    const dayItems = items.slice(day * 24, (day + 1) * 24);
    const label = dayItems[23].date.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" });
    return toPoint(label, dayItems);
  });
};

export function Monitoring() {
  const [timeRange, setTimeRange] = useState<TimeRange>("24h");

  const { historicalData, stats } = useMemo(() => {
    const hours = rangeHours[timeRange];
    const current = readings.slice(-hours);
    const previous = readings.slice(-hours * 2, -hours);

    const stat = (
      label: string,
      unit: string,
      color: string,
      calculate: (items: Reading[]) => number,
    ) => {
      const value = round(calculate(current));
      const change = round(value - round(calculate(previous)));
      return {
        label,
        color,
        value: `${value.toFixed(1)}${unit}`,
        change: `${change > 0 ? "+" : ""}${change.toFixed(1)}${unit}`,
        trend: change > 0 ? "up" : change < 0 ? "down" : "same",
      };
    };

    return {
      historicalData: toChartData(current, timeRange),
      stats: [
        stat("Средняя температура", "°C", "text-orange-600", (items) => average(items, "temperature")),
        stat("Средняя влажность", "%", "text-blue-600", (items) => average(items, "humidity")),
        stat("Часы освещения в день", " ч", "text-yellow-600", lightHours),
        stat("Влажность почвы", "%", "text-green-600", (items) => average(items, "soilMoisture")),
      ],
    };
  }, [timeRange]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl mb-2 text-gray-900">Мониторинг окружающей среды</h1>
        <p className="text-gray-600">Отслеживание исторических данных и трендов</p>
      </div>

      {/* Time range selector */}
      <div className="grid grid-cols-3 sm:flex gap-2 mb-6">
        {(["24h", "7d", "30d"] as const).map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-2 sm:px-4 py-2 text-sm sm:text-base rounded-lg transition-colors ${
              timeRange === range
                ? "bg-green-600 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            <span className="hidden sm:inline">Последние </span>
            {range === "24h" ? "24 часа" : range === "7d" ? "7 дней" : "30 дней"}
          </button>
        ))}
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">{stat.label}</span>
              {stat.trend === "up" && <TrendingUp className="h-4 w-4 text-green-500" />}
              {stat.trend === "down" && <TrendingDown className="h-4 w-4 text-red-500" />}
            </div>
            <div className={`text-2xl mb-1 ${stat.color}`}>{stat.value}</div>
            <div
              className={`text-sm ${
                stat.trend === "up"
                  ? "text-green-600"
                  : stat.trend === "down"
                    ? "text-red-600"
                    : "text-gray-500"
              }`}
            >
              {stat.change} от прошлого периода
            </div>
          </div>
        ))}
      </div>

      {/* Temperature & Humidity chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-5 w-5 text-gray-600" />
          <h2 className="text-lg text-gray-900">Тренды температуры и влажности</h2>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={historicalData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="time" stroke="#6b7280" />
            <YAxis stroke="#6b7280" width={36} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#f97316"
              strokeWidth={2}
              name="Температура (°C)"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="humidity"
              stroke="#3b82f6"
              strokeWidth={2}
              name="Влажность (%)"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Light & Soil Moisture chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-5 w-5 text-gray-600" />
          <h2 className="text-lg text-gray-900">Уровни освещения и влажности почвы</h2>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={historicalData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="time" stroke="#6b7280" />
            <YAxis stroke="#6b7280" width={36} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="light"
              stroke="#eab308"
              fill="#fef08a"
              strokeWidth={2}
              name="Уровень света (%)"
            />
            <Area
              type="monotone"
              dataKey="soilMoisture"
              stroke="#10b981"
              fill="#a7f3d0"
              strokeWidth={2}
              name="Влажность почвы (%)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}