import { useEffect, useState } from "react";

/** useState, который сохраняет значение в браузере и восстанавливает его после перезагрузки. */
export function usePersistentState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initialValue : (JSON.parse(saved) as T);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Хранилище недоступно (например, приватный режим): работаем без сохранения.
    }
  }, [key, value]);

  return [value, setValue] as const;
}
