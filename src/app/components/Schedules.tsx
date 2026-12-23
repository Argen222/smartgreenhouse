import { useState, type FormEvent } from "react";
import { Calendar, Clock, Plus, Trash2 } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import { usePersistentState } from "@/app/hooks/usePersistentState";

const systems = {
  lighting: { label: "Освещение", title: "Расписание освещения" },
  irrigation: { label: "Полив", title: "Расписание полива" },
  ventilation: { label: "Вентиляция", title: "Расписание вентиляции" },
  heating: { label: "Обогрев", title: "Расписание обогрева" },
};

type System = keyof typeof systems;

interface Schedule {
  id: string;
  system: System;
  /** Полив: время каждого запуска. Остальные системы: начало и конец работы. */
  times: string[];
}

const initialSchedules: Schedule[] = [
  { id: "lighting", system: "lighting", times: ["06:00", "20:00"] },
  { id: "irrigation", system: "irrigation", times: ["08:00", "16:00"] },
];

const formatTimes = ({ system, times }: Schedule) =>
  times.join(system === "irrigation" ? ", " : " - ");

const inputClass =
  "w-full min-w-0 rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 outline-none focus-visible:border-green-500 focus-visible:ring-2 focus-visible:ring-green-200";

export function Schedules() {
  const [schedules, setSchedules] = usePersistentState("greenhouse.schedules", initialSchedules);
  const [draft, setDraft] = useState<Schedule | null>(null);
  const [error, setError] = useState("");

  const isExisting = schedules.some((item) => item.id === draft?.id);

  const openDraft = (schedule: Schedule) => {
    setError("");
    setDraft(schedule);
  };

  const changeSystem = (system: System) => {
    if (!draft) return;
    const [start = "08:00", end = "18:00"] = draft.times;
    setError("");
    setDraft({ ...draft, system, times: system === "irrigation" ? [start] : [start, end] });
  };

  const changeTime = (index: number, value: string) => {
    if (!draft) return;
    setError("");
    setDraft({ ...draft, times: draft.times.map((time, i) => (i === index ? value : time)) });
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!draft) return;
    if (new Set(draft.times).size !== draft.times.length) {
      setError(
        draft.system === "irrigation"
          ? "Время полива не должно повторяться"
          : "Начало и конец не должны совпадать",
      );
      return;
    }
    const saved =
      draft.system === "irrigation" ? { ...draft, times: [...draft.times].sort() } : draft;
    setSchedules((prev) =>
      isExisting ? prev.map((item) => (item.id === saved.id ? saved : item)) : [...prev, saved],
    );
    setDraft(null);
  };

  const remove = () => {
    setSchedules((prev) => prev.filter((item) => item.id !== draft?.id));
    setDraft(null);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="h-5 w-5 text-gray-600" />
        <h2 className="text-lg text-gray-900">Расписание автоматизации</h2>
      </div>

      {schedules.length === 0 && (
        <p className="py-3 text-sm text-gray-500">Расписаний пока нет</p>
      )}
      {schedules.map((schedule) => (
        <div
          key={schedule.id}
          className="flex items-center justify-between gap-3 py-3 border-b border-gray-100"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Clock className="h-4 w-4 shrink-0 text-gray-400" />
            <div className="min-w-0">
              <div className="text-sm text-gray-900">{systems[schedule.system].title}</div>
              <div className="text-sm text-gray-500">Ежедневно: {formatTimes(schedule)}</div>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={() => openDraft(schedule)}>
            Изменить
          </Button>
        </div>
      ))}
      <Button
        variant="outline"
        className="w-full mt-5"
        onClick={() =>
          openDraft({ id: String(Date.now()), system: "irrigation", times: ["12:00"] })
        }
      >
        <Plus />
        Добавить новое расписание
      </Button>

      <Dialog open={draft !== null} onOpenChange={(open) => !open && setDraft(null)}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
          {draft && (
            <form onSubmit={save} className="space-y-4">
              <DialogHeader>
                <DialogTitle>{isExisting ? "Изменить расписание" : "Новое расписание"}</DialogTitle>
                <DialogDescription>Повторяется каждый день</DialogDescription>
              </DialogHeader>

              <label className="block space-y-1">
                <span className="text-sm text-gray-600">Система</span>
                <select
                  value={draft.system}
                  onChange={(event) => changeSystem(event.target.value as System)}
                  className={inputClass}
                >
                  {Object.entries(systems).map(([key, { label }]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>

              {draft.system === "irrigation" ? (
                <div className="space-y-2">
                  <div className="text-sm text-gray-600">Время полива</div>
                  {draft.times.map((time, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="time"
                        required
                        aria-label={`Время полива ${index + 1}`}
                        value={time}
                        onChange={(event) => changeTime(index, event.target.value)}
                        className={inputClass}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Убрать время ${index + 1}`}
                        disabled={draft.times.length === 1}
                        onClick={() => {
                          setError("");
                          setDraft({ ...draft, times: draft.times.filter((_, i) => i !== index) });
                        }}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setDraft({ ...draft, times: [...draft.times, ""] })}
                  >
                    <Plus />
                    Добавить время
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {["Начало", "Конец"].map((label, index) => (
                    <label key={label} className="block space-y-1 min-w-0">
                      <span className="text-sm text-gray-600">{label}</span>
                      <input
                        type="time"
                        required
                        value={draft.times[index]}
                        onChange={(event) => changeTime(index, event.target.value)}
                        className={inputClass}
                      />
                    </label>
                  ))}
                </div>
              )}

              {error && (
                <p role="alert" className="text-sm text-red-600">
                  {error}
                </p>
              )}

              <DialogFooter>
                {isExisting && (
                  <Button
                    type="button"
                    variant="outline"
                    className="text-red-600 sm:mr-auto"
                    onClick={remove}
                  >
                    Удалить
                  </Button>
                )}
                <Button type="button" variant="outline" onClick={() => setDraft(null)}>
                  Отмена
                </Button>
                <Button type="submit" className="bg-green-600 hover:bg-green-700">
                  Сохранить
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
