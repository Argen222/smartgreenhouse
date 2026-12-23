import { useEffect, useState } from "react";
import { Switch } from "@/app/components/ui/switch";
import { Slider } from "@/app/components/ui/slider";
import { Button } from "@/app/components/ui/button";
import { Schedules } from "@/app/components/Schedules";
import { usePersistentState } from "@/app/hooks/usePersistentState";
import { Lightbulb, Droplet, Wind, ThermometerSun, Waves, TrendingUp, TrendingDown, Zap, Sun, Settings, Battery, BatteryCharging } from "lucide-react";

export function Controls() {
  const [controls, setControls] = usePersistentState("greenhouse.controls", {
    lighting: true,
    irrigation: false,
    ventilation: true,
    heating: false,
    autoMode: true,
  });

  const [settings, setSettings] = usePersistentState("greenhouse.settings", {
    lightIntensity: 75,
    irrigationDuration: 15,
    ventilationSpeed: 60,
    targetTemperature: 24,
  });

  // Water tank state
  const [waterLevel, setWaterLevel] = usePersistentState("greenhouse.waterLevel", 85); // percentage
  const [isFilling, setIsFilling] = useState(false);
  const waterTank = {
    currentLevel: waterLevel,
    capacity: 500, // liters
    flowRate: 12, // liters per minute when irrigating
  };

  // The pump runs only while it fills the tank
  const motorState = {
    isRunning: isFilling,
    speed: 1450, // RPM
    power: 750, // Watts
    temperature: 42, // Celsius
  };

  // Simulate the tank (faster than real time) until real sensors are connected
  const levelChange = (isFilling ? 2 : 0) - (controls.irrigation ? 1 : 0);
  useEffect(() => {
    if (levelChange === 0) return;
    const interval = setInterval(() => {
      setWaterLevel((prev) => Math.max(0, Math.min(100, prev + levelChange)));
    }, 1000);
    return () => clearInterval(interval);
  }, [levelChange, setWaterLevel]);

  // A full tank stops the pump, an empty one stops irrigation
  useEffect(() => {
    if (waterLevel >= 100) setIsFilling(false);
    if (waterLevel <= 0) setControls((prev) => ({ ...prev, irrigation: false }));
  }, [waterLevel, setControls]);

  // Solar panel state
  const [solarState] = useState({
    currentPower: 2800, // Watts
    maxPower: 3000, // Watts
    batteryLevel: 78, // percentage
    dailyEnergy: 18.5, // kWh
    efficiency: 93, // percentage
  });

  const toggleControl = (key: keyof typeof controls) => {
    setControls((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const currentWaterLiters = (waterTank.currentLevel / 100) * waterTank.capacity;
  const estimatedIrrigationTime = controls.irrigation 
    ? (currentWaterLiters / waterTank.flowRate).toFixed(0) 
    : "—";

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl mb-2 text-gray-900">Управление теплицей</h1>
        <p className="text-gray-600">Управление и автоматизация систем теплицы</p>
      </div>

      {/* Auto mode toggle */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl mb-1">Автоматический режим</h2>
            <p className="text-green-100">Позвольте ИИ оптимизировать условия для ваших растений</p>
          </div>
          <Switch
            checked={controls.autoMode}
            onCheckedChange={() => toggleControl("autoMode")}
            className="data-[state=checked]:bg-white data-[state=checked]:[&>span]:bg-green-600"
          />
        </div>
      </div>

      {/* Solar Panel & Motor System */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Solar Panel Visualization */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-6">
            <Sun className="h-5 w-5 text-orange-500" />
            <h2 className="text-lg text-gray-900">Солнечная энергия</h2>
          </div>

          <div className="space-y-6">
            {/* Solar Panel Visual */}
            <div className="relative flex justify-center">
              <div className="w-full max-w-[220px] bg-gradient-to-br from-slate-700 via-slate-600 to-slate-700 rounded-lg p-2 overflow-hidden relative">
                {/* Solar panel grid */}
                <div className="grid grid-cols-3 gap-1">
                  {[...Array(9)].map((_, i) => (
                    <div 
                      key={i}
                      className="aspect-square bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 rounded border border-blue-700 relative overflow-hidden"
                    >
                      {/* Solar cell reflections */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent" />
                      {/* Energy pulse animation */}
                      <div 
                        className="absolute inset-0 bg-gradient-to-br from-yellow-400/30 to-transparent animate-pulse"
                        style={{
                          animationDelay: `${i * 0.2}s`,
                          animationDuration: '2s'
                        }}
                      />
                    </div>
                  ))}
                </div>

                {/* Sun rays animation */}
                <div className="absolute -top-5 left-1/2 -translate-x-1/2">
                  <div className="relative w-10 h-10">
                    <Sun className="w-10 h-10 text-yellow-400 animate-pulse" />
                    {/* Animated rays */}
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-0.5 bg-gradient-to-b from-yellow-300 to-transparent opacity-60"
                        style={{
                          height: '40px',
                          transform: `rotate(${i * 45}deg) translateY(-50%)`,
                          transformOrigin: 'top center',
                          animation: 'sunray 3s ease-in-out infinite',
                          animationDelay: `${i * 0.2}s`
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Energy flow indicator */}
                <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                  <Zap className="h-3 w-3" />
                  <span>Активна</span>
                </div>
              </div>
            </div>

            {/* Solar Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg p-3 border border-orange-200">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="h-4 w-4 text-orange-600" />
                  <span className="text-xs text-orange-900">Текущая мощность</span>
                </div>
                <div className="text-xl text-orange-900">{solarState.currentPower} Вт</div>
                <div className="text-xs text-orange-700 mt-1">
                  из {solarState.maxPower} Вт макс.
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200">
                <div className="flex items-center gap-2 mb-1">
                  {solarState.batteryLevel > 50 ? (
                    <BatteryCharging className="h-4 w-4 text-green-600" />
                  ) : (
                    <Battery className="h-4 w-4 text-green-600" />
                  )}
                  <span className="text-xs text-green-900">Батарея</span>
                </div>
                <div className="text-xl text-green-900">{solarState.batteryLevel}%</div>
                <div className="w-full bg-green-200 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-green-600 transition-all duration-1000"
                    style={{ width: `${solarState.batteryLevel}%` }}
                  />
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-3 border border-blue-200">
                <div className="text-xs text-blue-900 mb-1">Сегодня выработано</div>
                <div className="text-xl text-blue-900">{solarState.dailyEnergy} кВт⋅ч</div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-3 border border-purple-200">
                <div className="text-xs text-purple-900 mb-1">Эффективность</div>
                <div className="text-xl text-purple-900">{solarState.efficiency}%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Water Pump Motor Visualization */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-6">
            <Settings className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg text-gray-900">Водяной насос</h2>
          </div>

          <div className="space-y-6">
            {/* Motor Visual */}
            <div className="relative flex justify-center">
              <div className="relative w-48 h-48">
                {/* Motor housing */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-600 via-gray-500 to-gray-600 rounded-lg shadow-xl flex items-center justify-center">
                  {/* Motor rotating part */}
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    {/* Main rotor */}
                    <div 
                      className={`absolute inset-0 bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-700 rounded-full shadow-lg ${motorState.isRunning ? 'animate-spin-slow' : ''}`}
                      style={{
                        animation: motorState.isRunning ? 'spin 2s linear infinite' : 'none'
                      }}
                    >
                      {/* Rotor blades/vanes */}
                      {[...Array(6)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute top-1/2 left-1/2 w-2 h-16 bg-gradient-to-b from-yellow-400 to-yellow-600 origin-top"
                          style={{
                            transform: `translateX(-50%) rotate(${i * 60}deg)`,
                          }}
                        />
                      ))}
                      {/* Center hub */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full border-4 border-gray-600 shadow-inner" />
                    </div>
                  </div>

                  {/* Motor vents */}
                  <div className="absolute top-2 left-2 right-2 flex justify-between">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="w-1 h-6 bg-gray-700 rounded" />
                    ))}
                  </div>
                </div>

                {/* Status indicator */}
                <div className={`absolute -top-2 -right-2 w-4 h-4 rounded-full ${motorState.isRunning ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />

                {/* Water inlet/outlet pipes */}
                <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-8 h-6 bg-gray-400 rounded-l-lg border-2 border-gray-500" />
                <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-8 h-6 bg-blue-400 rounded-r-lg border-2 border-blue-500 overflow-hidden">
                  {motorState.isRunning && (
                    <div 
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                      style={{
                        animation: 'flow 1s ease-in-out infinite'
                      }}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Motor Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg p-3 border border-indigo-200">
                <div className="flex items-center gap-2 mb-1">
                  <Settings className="h-4 w-4 text-indigo-600" />
                  <span className="text-xs text-indigo-900">Скорость</span>
                </div>
                <div className="text-xl text-indigo-900">
                  {motorState.isRunning ? motorState.speed : 0} <span className="text-sm">об/мин</span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-3 border border-yellow-200">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="h-4 w-4 text-yellow-600" />
                  <span className="text-xs text-yellow-900">Мощность</span>
                </div>
                <div className="text-xl text-yellow-900">
                  {motorState.isRunning ? motorState.power : 0} <span className="text-sm">Вт</span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-3 border border-red-200">
                <div className="flex items-center gap-2 mb-1">
                  <ThermometerSun className="h-4 w-4 text-red-600" />
                  <span className="text-xs text-red-900">Температура</span>
                </div>
                <div className="text-xl text-red-900">{motorState.temperature}°C</div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200">
                <div className="text-xs text-green-900 mb-1">Статус</div>
                <div className="text-lg text-green-900">
                  {motorState.isRunning ? "Работает" : "Остановлен"}
                </div>
                {motorState.isRunning && (
                  <div className="flex items-center gap-1 mt-1 text-xs text-green-700">
                    <TrendingUp className="h-3 w-3" />
                    <span>Заполнение бака</span>
                  </div>
                )}
              </div>
            </div>

            {/* Energy source indicator */}
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-orange-200 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sun className="h-5 w-5 text-orange-500" />
                  <span className="text-sm text-gray-900">Питание от солнечной энергии</span>
                </div>
                <div className="flex items-center gap-1 text-green-600">
                  <Zap className="h-4 w-4" />
                  <span className="text-sm font-bold">{motorState.isRunning ? motorState.power : 0} Вт</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Water Tank Visualization */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 mb-6">
        <div className="flex items-center gap-2 mb-6">
          <Waves className="h-5 w-5 text-blue-600" />
          <h2 className="text-lg text-gray-900">Резервуар для воды</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Tank Visual */}
          <div className="lg:col-span-1 flex flex-col items-center">
            <div className="relative w-full max-w-[200px]">
              {/* Tank container */}
              <div className="relative w-full h-[280px] bg-gradient-to-b from-gray-100 to-gray-200 rounded-lg border-4 border-gray-300 overflow-hidden shadow-inner">
                {/* Water level */}
                <div 
                  className="absolute bottom-0 w-full bg-gradient-to-b from-blue-400 to-blue-600 transition-all duration-1000 ease-out"
                  style={{ height: `${waterTank.currentLevel}%` }}
                >
                  {/* Water wave animation */}
                  <div className="absolute top-0 left-0 w-full h-8 overflow-hidden">
                    <div className="absolute w-[200%] h-full animate-wave bg-gradient-to-r from-transparent via-blue-300 to-transparent opacity-60"
                      style={{
                        animation: 'wave 3s ease-in-out infinite',
                      }}
                    />
                  </div>
                  {/* Water shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent" />
                </div>

                {/* Level markers */}
                <div className="absolute inset-y-0 right-2 flex flex-col justify-between py-2 text-xs text-gray-600 font-medium">
                  <span>100%</span>
                  <span>75%</span>
                  <span>50%</span>
                  <span>25%</span>
                  <span>0%</span>
                </div>

                {/* Current level indicator */}
                <div 
                  className="absolute right-0 flex items-center transition-all duration-1000"
                  style={{ 
                    bottom: `${waterTank.currentLevel}%`,
                    transform: 'translateY(50%)'
                  }}
                >
                  <div className="bg-blue-600 text-white text-xs px-2 py-1 rounded-l-md font-bold shadow-lg">
                    {waterTank.currentLevel}%
                  </div>
                </div>
              </div>

              {/* Tank label */}
              <div className="text-center mt-4">
                <div className="text-2xl text-gray-900">
                  {currentWaterLiters.toFixed(0)} л
                </div>
                <div className="text-sm text-gray-500">
                  из {waterTank.capacity} л
                </div>
              </div>
            </div>
          </div>

          {/* Tank Stats & Controls */}
          <div className="lg:col-span-2 space-y-4">
            {/* Status Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-blue-900">Статус системы</span>
                  <div className={`w-2 h-2 rounded-full ${controls.irrigation ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                </div>
                <div className="text-xl text-blue-900">
                  {controls.irrigation ? "Полив активен" : "Ожидание"}
                </div>
                {controls.irrigation && (
                  <div className="mt-2 flex items-center gap-1 text-blue-700 text-sm">
                    <TrendingDown className="h-4 w-4" />
                    <span>-{waterTank.flowRate} л/мин</span>
                  </div>
                )}
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-green-900">Заполнение</span>
                  {isFilling && (
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  )}
                </div>
                <div className="text-xl text-green-900">
                  {waterTank.currentLevel >= 100 ? "Полный" : `${(100 - waterTank.currentLevel).toFixed(0)}% до полного`}
                </div>
                <div className="mt-2 text-green-700 text-sm">
                  {isFilling ? "Насос качает воду" : "Насос остановлен"}
                </div>
              </div>
            </div>

            {/* Water flow visualization when irrigating */}
            {controls.irrigation && (
              <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Droplet className="h-5 w-5 text-blue-600" />
                  <span className="text-blue-900">Активный полив</span>
                </div>
                
                {/* Animated water flow */}
                <div className="relative h-12 bg-white rounded-lg overflow-hidden border border-blue-200">
                  <div className="absolute inset-0 flex items-center gap-2 px-4">
                    <Waves className="h-5 w-5 text-blue-500" />
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 animate-pulse"
                        style={{
                          animation: 'flow 2s ease-in-out infinite',
                          width: '60%'
                        }}
                      />
                    </div>
                    <div className="text-sm text-gray-700">{waterTank.flowRate} л/мин</div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Оставшееся время:</span>
                    <span className="ml-2 text-gray-900">{estimatedIrrigationTime} мин</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Расход воды:</span>
                    <span className="ml-2 text-gray-900">{(waterTank.flowRate * settings.irrigationDuration).toFixed(0)} л</span>
                  </div>
                </div>
              </div>
            )}

            {/* Tank info */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="space-y-1">
                <div className="text-xs text-gray-500">Емкость резервуара</div>
                <div className="text-lg text-gray-900">{waterTank.capacity} л</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-gray-500">Скорость потока</div>
                <div className="text-lg text-gray-900">{waterTank.flowRate} л/мин</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-gray-500">Использовано сегодня</div>
                <div className="text-lg text-gray-900">48 л</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-gray-500">Среднее в день</div>
                <div className="text-lg text-gray-900">52 л</div>
              </div>
            </div>

            {/* Quick actions */}
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <Button 
                variant="outline" 
                size="sm"
                className="sm:flex-1"
                onClick={() => setIsFilling((prev) => !prev)}
                disabled={!isFilling && waterTank.currentLevel >= 100}
              >
                {isFilling ? "Остановить насос" : "Заполнить резервуар"}
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className="sm:flex-1"
                onClick={() => toggleControl("irrigation")}
                disabled={controls.autoMode || waterTank.currentLevel <= 0}
              >
                {controls.irrigation ? "Остановить полив" : "Начать полив"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Manual controls */}
      {controls.autoMode && (
        <p className="mb-3 text-sm text-gray-600">
          Чтобы управлять системами вручную, выключите автоматический режим.
        </p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <Lightbulb className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Лампы для роста</div>
                <div className="text-sm text-gray-500">
                  {controls.lighting ? "Включены" : "Выключены"}
                </div>
              </div>
            </div>
            <Switch
              checked={controls.lighting}
              onCheckedChange={() => toggleControl("lighting")}
              disabled={controls.autoMode}
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Интенсивность</span>
              <span className="text-gray-900">{settings.lightIntensity}%</span>
            </div>
            <Slider
              value={[settings.lightIntensity]}
              onValueChange={([value]) =>
                setSettings((prev) => ({ ...prev, lightIntensity: value }))
              }
              disabled={controls.autoMode}
              max={100}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Droplet className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Система полива</div>
                <div className="text-sm text-gray-500">
                  {controls.irrigation ? "Работает" : "Ожидание"}
                </div>
              </div>
            </div>
            <Switch
              checked={controls.irrigation}
              onCheckedChange={() => toggleControl("irrigation")}
              disabled={controls.autoMode || waterTank.currentLevel <= 0}
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Длительность</span>
              <span className="text-gray-900">{settings.irrigationDuration} мин</span>
            </div>
            <Slider
              value={[settings.irrigationDuration]}
              onValueChange={([value]) =>
                setSettings((prev) => ({ ...prev, irrigationDuration: value }))
              }
              disabled={controls.autoMode}
              min={5}
              max={60}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-cyan-100 p-2 rounded-lg">
                <Wind className="h-5 w-5 text-cyan-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Вентиляция</div>
                <div className="text-sm text-gray-500">
                  {controls.ventilation ? "Работает" : "Выключена"}
                </div>
              </div>
            </div>
            <Switch
              checked={controls.ventilation}
              onCheckedChange={() => toggleControl("ventilation")}
              disabled={controls.autoMode}
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Скорость вентилятора</span>
              <span className="text-gray-900">{settings.ventilationSpeed}%</span>
            </div>
            <Slider
              value={[settings.ventilationSpeed]}
              onValueChange={([value]) =>
                setSettings((prev) => ({ ...prev, ventilationSpeed: value }))
              }
              disabled={controls.autoMode}
              max={100}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-orange-100 p-2 rounded-lg">
                <ThermometerSun className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Контроль климата</div>
                <div className="text-sm text-gray-500">
                  {controls.heating ? "Нагрев" : "Ожидание"}
                </div>
              </div>
            </div>
            <Switch
              checked={controls.heating}
              onCheckedChange={() => toggleControl("heating")}
              disabled={controls.autoMode}
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Целевая температура</span>
              <span className="text-gray-900">{settings.targetTemperature}°C</span>
            </div>
            <Slider
              value={[settings.targetTemperature]}
              onValueChange={([value]) =>
                setSettings((prev) => ({ ...prev, targetTemperature: value }))
              }
              disabled={controls.autoMode}
              min={15}
              max={35}
            />
          </div>
        </div>
      </div>

      {/* Schedules */}
      <Schedules />
    </div>
  );
}
