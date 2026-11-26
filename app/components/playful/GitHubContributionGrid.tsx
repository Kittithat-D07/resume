import { useMemo } from "react";
import { allRepos } from "~/data/projects";

const WEEKS = 26;
const DAYS = 7;

type Cell = {
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  date: Date;
};

function buildGrid(): Cell[] {
  const pushesByDay = new Map<string, number>();

  for (const repo of allRepos) {
    if (repo.isFork || !repo.pushedAt) continue;
    const pushed = new Date(repo.pushedAt);
    const created = new Date(repo.createdAt);
    const span = Math.max(1, Math.round((pushed.getTime() - created.getTime()) / 86_400_000));
    const step = Math.max(1, Math.round(span / 12));

    for (let day = 0; day <= span; day += step) {
      const date = new Date(created.getTime() + day * 86_400_000);
      const key = date.toISOString().slice(0, 10);
      pushesByDay.set(key, (pushesByDay.get(key) ?? 0) + 1);
    }
  }

  const cells: Cell[] = [];
  const today = new Date();
  const end = new Date(today);
  end.setHours(0, 0, 0, 0);
  const start = new Date(end);
  start.setDate(start.getDate() - (WEEKS * DAYS - 1));
  const shift = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - shift);

  for (let i = 0; i < WEEKS * DAYS; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    if (date > end) {
      cells.push({ count: 0, level: 0, date });
      continue;
    }
    const key = date.toISOString().slice(0, 10);
    const count = pushesByDay.get(key) ?? 0;
    const level: Cell["level"] = count === 0 ? 0 : count === 1 ? 1 : count === 2 ? 2 : count >= 3 ? 3 : 2;
    cells.push({ count, level, date });
  }

  return cells;
}

const LEVEL_CLASSES = [
  "bg-[var(--color-surface-muted)]",
  "bg-[var(--color-accent)]/25",
  "bg-[var(--color-accent)]/45",
  "bg-[var(--color-accent)]/70",
  "bg-[var(--color-accent)]",
];

export function GitHubContributionGrid() {
  const cells = useMemo(buildGrid, []);
  const activeDays = cells.filter((cell) => cell.count > 0).length;

  return (
    <div>
      <div
        className="grid grid-flow-col grid-rows-7 gap-[3px]"
        role="img"
        aria-label={`GitHub activity: ${activeDays} active days in the last ${WEEKS} weeks`}
      >
        {cells.map((cell, index) => (
          <span
            key={index}
            title={`${cell.date.toISOString().slice(0, 10)} — ${cell.count} push`}
            className={`size-[9px] rounded-[2px] ${LEVEL_CLASSES[cell.level]}`}
          />
        ))}
      </div>
      <p className="mt-3 font-mono text-[10px] text-[var(--color-ink-faint)]">
        {activeDays} active days · last {WEEKS} weeks
      </p>
    </div>
  );
}