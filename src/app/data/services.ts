import {
  Droplets,
  Hammer,
  Lightbulb,
  Package,
  Thermometer,
  Wind,
  type LucideIcon,
} from "lucide-react";

interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  items: { icon?: LucideIcon; title: string; text: string }[];
  action: string;
  /** Текст, с которого начнётся сообщение клиента в WhatsApp */
  message: string;
}

export const services: Service[] = [
  {
    id: "parts",
    icon: Package,
    title: "Продажа деталей",
    description: "Детали и оборудование для умной теплицы",
    items: [
      { icon: Thermometer, title: "Датчики", text: "Температура, влажность воздуха и почвы, свет, CO₂" },
      { icon: Droplets, title: "Полив", text: "Насосы, резервуары, трубки и клапаны" },
      { icon: Lightbulb, title: "Освещение", text: "Лампы для роста растений" },
      { icon: Wind, title: "Климат", text: "Вентиляция и обогрев" },
    ],
    action: "Узнать цену и наличие",
    message: "Здравствуйте! Хочу узнать цену и наличие деталей для теплицы.",
  },
  {
    id: "construction",
    icon: Hammer,
    title: "Строительство теплиц",
    description: "Теплица под ваш участок и ваши растения",
    items: [
      { title: "Обсуждаем задачу", text: "Размер, место и что будете выращивать" },
      { title: "Считаем стоимость", text: "Материалы, оборудование и работа" },
      { title: "Строим теплицу", text: "Собираем каркас и покрытие" },
      { title: "Подключаем автоматику", text: "Полив, свет, вентиляция и датчики" },
    ],
    action: "Обсудить строительство",
    message: "Здравствуйте! Хочу обсудить строительство теплицы.",
  },
];
