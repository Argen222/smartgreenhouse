import { useState, useEffect } from "react";
import { Thermometer, Droplets, Sun, Wind, Zap, AlertCircle } from "lucide-react";

interface SensorData {
  temperature: number;
  humidity: number;
  light: number;
  soilMoisture: number;
  co2: number;
  ventilation: number;
}

export function Dashboard() {
  const [sensorData, setSensorData] = useState<SensorData>({
    temperature: 24,
    humidity: 65,
    light: 75,
    soilMoisture: 58,
    co2: 420,
    ventilation: 45,
  });

  // Simulate real-time sensor updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData((prev) => ({
        temperature: Math.max(18, Math.min(32, prev.temperature + (Math.random() - 0.5) * 2)),
        humidity: Math.max(40, Math.min(90, prev.humidity + (Math.random() - 0.5) * 5)),
        light: Math.max(0, Math.min(100, prev.light + (Math.random() - 0.5) * 10)),
        soilMoisture: Math.max(20, Math.min(80, prev.soilMoisture + (Math.random() - 0.5) * 3)),
        co2: Math.max(350, Math.min(600, prev.co2 + (Math.random() - 0.5) * 20)),
        ventilation: Math.max(0, Math.min(100, prev.ventilation + (Math.random() - 0.5) * 8)),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (value: number, min: number, max: number) => {
    if (value < min || value > max) return "text-red-600 bg-red-50 border-red-200";
    if (value < min + 5 || value > max - 5) return "text-yellow-600 bg-yellow-50 border-yellow-200";
    return "text-green-600 bg-green-50 border-green-200";
  };

  const cards = [
    {
      icon: Thermometer,
      label: "Температура",
      value: `${sensorData.temperature.toFixed(1)}°C`,
      status: getStatusColor(sensorData.temperature, 20, 28),
      optimal: "20-28°C",
    },
    {
      icon: Droplets,
      label: "Влажность",
      value: `${sensorData.humidity.toFixed(0)}%`,
      status: getStatusColor(sensorData.humidity, 50, 80),
      optimal: "50-80%",
    },
    {
      icon: Sun,
      label: "Уровень света",
      value: `${sensorData.light.toFixed(0)}%`,
      status: getStatusColor(sensorData.light, 60, 100),
      optimal: "60-100%",
    },
    {
      icon: Droplets,
      label: "Влажность почвы",
      value: `${sensorData.soilMoisture.toFixed(0)}%`,
      status: getStatusColor(sensorData.soilMoisture, 40, 70),
      optimal: "40-70%",
    },
    {
      icon: Zap,
      label: "Уровень CO₂",
      value: `${sensorData.co2.toFixed(0)} ppm`,
      status: getStatusColor(sensorData.co2, 380, 500),
      optimal: "380-500 ppm",
    },
    {
      icon: Wind,
      label: "Вентиляция",
      value: `${sensorData.ventilation.toFixed(0)}%`,
      status: "text-blue-600 bg-blue-50 border-blue-200",
      optimal: "Активна",
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl mb-2 text-gray-900">Обзор теплицы</h1>
        <p className="text-gray-600">Мониторинг состояния окружающей среды в реальном времени</p>
      </div>

      {/* Alert banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-start gap-3">
        <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
        <div>
          <p className="text-blue-900 mb-1">Статус системы: Все системы работают</p>
          <p className="text-sm text-blue-700">Обновлено: {new Date().toLocaleTimeString('ru-RU')}</p>
        </div>
      </div>

      {/* Sensor cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`rounded-xl border-2 p-6 transition-all hover:shadow-lg ${card.status}`}
            >
              <div className="flex items-start justify-between mb-4">
                <Icon className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-3xl mb-1">{card.value}</div>
                  <div className="text-sm opacity-75">Оптимум: {card.optimal}</div>
                </div>
              </div>
              <div className="font-medium">{card.label}</div>
            </div>
          );
        })}
      </div>

      {/* Quick stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-sm text-gray-600 mb-1">Расход энергии сегодня</div>
          <div className="text-2xl text-gray-900">12.4 кВт⋅ч</div>
          <div className="text-sm text-green-600 mt-2">↓ 8% от вчерашнего</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-sm text-gray-600 mb-1">Расход воды сегодня</div>
          <div className="text-2xl text-gray-900">45.2 л</div>
          <div className="text-sm text-green-600 mt-2">↓ 12% от вчерашнего</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-sm text-gray-600 mb-1">Активные растения</div>
          <div className="text-2xl text-gray-900">24 / 30</div>
          <div className="text-sm text-gray-600 mt-2">80% заполнено</div>
        </div>
      </div>
    </div>
  );
}