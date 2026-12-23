import { useState } from "react";
import { Leaf, Droplets, Sun, Calendar, AlertTriangle, CheckCircle } from "lucide-react";
import { Progress } from "@/app/components/ui/progress";

interface Plant {
  id: number;
  name: string;
  species: string;
  plantedDate: string;
  health: number;
  waterLevel: number;
  lightExposure: number;
  daysToHarvest: number;
  status: "healthy" | "warning" | "critical";
  notes: string;
}

const mockPlants: Plant[] = [
  {
    id: 1,
    name: "Томаты Зона А",
    species: "Solanum lycopersicum",
    plantedDate: "2026-01-15",
    health: 95,
    waterLevel: 68,
    lightExposure: 85,
    daysToHarvest: 12,
    status: "healthy",
    notes: "Растут хорошо, стадия плодоношения",
  },
  {
    id: 2,
    name: "Салат Грядка 1",
    species: "Lactuca sativa",
    plantedDate: "2026-01-22",
    health: 88,
    waterLevel: 72,
    lightExposure: 78,
    daysToHarvest: 8,
    status: "healthy",
    notes: "Скоро готов к сбору",
  },
  {
    id: 3,
    name: "Огурцы Шпалера Б",
    species: "Cucumis sativus",
    plantedDate: "2026-01-18",
    health: 72,
    waterLevel: 45,
    lightExposure: 68,
    daysToHarvest: 15,
    status: "warning",
    notes: "Обнаружен низкий уровень воды",
  },
  {
    id: 4,
    name: "Базилик Секция В",
    species: "Ocimum basilicum",
    plantedDate: "2026-01-25",
    health: 92,
    waterLevel: 75,
    lightExposure: 82,
    daysToHarvest: 5,
    status: "healthy",
    notes: "Оптимальные условия",
  },
  {
    id: 5,
    name: "Перец Сладкий Г",
    species: "Capsicum annuum",
    plantedDate: "2026-01-10",
    health: 58,
    waterLevel: 38,
    lightExposure: 55,
    daysToHarvest: 18,
    status: "critical",
    notes: "Требуется немедленное внимание",
  },
  {
    id: 6,
    name: "Клубника Ряд Д",
    species: "Fragaria × ananassa",
    plantedDate: "2026-01-20",
    health: 85,
    waterLevel: 65,
    lightExposure: 75,
    daysToHarvest: 20,
    status: "healthy",
    notes: "Стадия цветения",
  },
];

export function Plants() {
  const [plants] = useState<Plant[]>(mockPlants);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);

  const getStatusBadge = (status: Plant["status"]) => {
    switch (status) {
      case "healthy":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
            <CheckCircle className="h-3 w-3" />
            Здоровые
          </span>
        );
      case "warning":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm">
            <AlertTriangle className="h-3 w-3" />
            Внимание
          </span>
        );
      case "critical":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm">
            <AlertTriangle className="h-3 w-3" />
            Критическое
          </span>
        );
    }
  };

  const getHealthColor = (health: number) => {
    if (health >= 80) return "bg-green-500";
    if (health >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  const healthyCount = plants.filter((p) => p.status === "healthy").length;
  const warningCount = plants.filter((p) => p.status === "warning").length;
  const criticalCount = plants.filter((p) => p.status === "critical").length;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl mb-2 text-gray-900">Управление растениями</h1>
        <p className="text-gray-600">Мониторинг здоровья и роста отдельных растений</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600 mb-1">Всего растений</div>
          <div className="text-3xl text-gray-900">{plants.length}</div>
        </div>
        <div className="bg-green-50 rounded-lg border border-green-200 p-4">
          <div className="text-sm text-green-700 mb-1">Здоровые</div>
          <div className="text-3xl text-green-700">{healthyCount}</div>
        </div>
        <div className="bg-yellow-50 rounded-lg border border-yellow-200 p-4">
          <div className="text-sm text-yellow-700 mb-1">Требуют внимания</div>
          <div className="text-3xl text-yellow-700">{warningCount}</div>
        </div>
        <div className="bg-red-50 rounded-lg border border-red-200 p-4">
          <div className="text-sm text-red-700 mb-1">Критическое</div>
          <div className="text-3xl text-red-700">{criticalCount}</div>
        </div>
      </div>

      {/* Plants grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {plants.map((plant) => (
          <div
            key={plant.id}
            className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => setSelectedPlant(plant)}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Leaf className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{plant.name}</h3>
                  <p className="text-sm text-gray-500 italic">{plant.species}</p>
                </div>
              </div>
              {getStatusBadge(plant.status)}
            </div>

            {/* Health indicator */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Общее здоровье</span>
                <span className="text-gray-900">{plant.health}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${getHealthColor(plant.health)}`}
                  style={{ width: `${plant.health}%` }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                  <Droplets className="h-3 w-3" />
                  Вода
                </div>
                <div className="text-sm text-gray-900">{plant.waterLevel}%</div>
              </div>
              <div>
                <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                  <Sun className="h-3 w-3" />
                  Свет
                </div>
                <div className="text-sm text-gray-900">{plant.lightExposure}%</div>
              </div>
              <div>
                <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                  <Calendar className="h-3 w-3" />
                  Сбор
                </div>
                <div className="text-sm text-gray-900">{plant.daysToHarvest}д</div>
              </div>
            </div>

            {/* Notes */}
            <div className="pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-600">{plant.notes}</p>
            </div>

            {/* Planted date */}
            <div className="mt-3 text-xs text-gray-400">
              Посажено: {new Date(plant.plantedDate).toLocaleDateString('ru-RU')}
            </div>
          </div>
        ))}
      </div>

      {/* Detail modal (simple version) */}
      {selectedPlant && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedPlant(null)}
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full max-h-full overflow-y-auto p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-6">
              <div>
                <h2 className="text-2xl text-gray-900 mb-1">{selectedPlant.name}</h2>
                <p className="text-gray-500 italic">{selectedPlant.species}</p>
              </div>
              {getStatusBadge(selectedPlant.status)}
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Уровень воды</label>
                <Progress value={selectedPlant.waterLevel} className="mb-2" />
                <span className="text-sm text-gray-900">{selectedPlant.waterLevel}%</span>
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Уровень света</label>
                <Progress value={selectedPlant.lightExposure} className="mb-2" />
                <span className="text-sm text-gray-900">{selectedPlant.lightExposure}%</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h3 className="font-medium text-gray-900 mb-2">Информация о росте</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Дата посадки:</span>
                  <span className="text-gray-900">
                    {new Date(selectedPlant.plantedDate).toLocaleDateString('ru-RU')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Дней до сбора:</span>
                  <span className="text-gray-900">{selectedPlant.daysToHarvest} дней</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Общее здоровье:</span>
                  <span className="text-gray-900">{selectedPlant.health}%</span>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-medium text-gray-900 mb-2">Заметки</h3>
              <p className="text-sm text-gray-600">{selectedPlant.notes}</p>
            </div>

            <button
              onClick={() => setSelectedPlant(null)}
              className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Закрыть
            </button>
          </div>
        </div>
      )}
    </div>
  );
}