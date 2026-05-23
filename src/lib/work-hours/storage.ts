import type { WorkDayEntry, WorkHoursState } from "./types";
import { buildDefaultWeek, buildDefaultWeekEntry } from "./calculate";

const LS_KEY = "ferramenta-ninja:horas-trabalhadas";

function getTodayStr(): string {
	const now = new Date();
	const y = now.getFullYear();
	const m = String(now.getMonth() + 1).padStart(2, "0");
	const d = String(now.getDate()).padStart(2, "0");
	return `${y}-${m}-${d}`;
}

function ensureTodayInEntries(
	entries: Record<string, WorkDayEntry>,
): Record<string, WorkDayEntry> {
	const todayStr = getTodayStr();
	if (!entries[todayStr]) {
		return { ...entries, [todayStr]: buildDefaultWeekEntry(todayStr) };
	}
	return entries;
}

export function defaultState(): WorkHoursState {
	return {
		entries: ensureTodayInEntries(buildDefaultWeek(0)),
		dailyTargetMinutes: 480,
		weeklyTargetMinutes: 2400,
		currentWeekOffset: 0,
		selectedDate: getTodayStr(),
	};
}

export function loadState(): WorkHoursState {
	if (typeof window === "undefined") return defaultState();
	try {
		const raw = localStorage.getItem(LS_KEY);
		if (!raw) return defaultState();
		const parsed = JSON.parse(raw) as Partial<WorkHoursState>;

		const todayStr = getTodayStr();
		const entries = ensureTodayInEntries(
			(parsed.entries as Record<string, WorkDayEntry>) || buildDefaultWeek(0),
		);

		return {
			entries,
			dailyTargetMinutes: parsed.dailyTargetMinutes ?? 480,
			weeklyTargetMinutes: parsed.weeklyTargetMinutes ?? 2400,
			currentWeekOffset: parsed.currentWeekOffset ?? 0,
			selectedDate: parsed.selectedDate || todayStr,
		};
	} catch {
		return defaultState();
	}
}

export function saveState(state: WorkHoursState): void {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(LS_KEY, JSON.stringify(state));
	} catch {
		// localStorage might be full or unavailable
	}
}

export function clearState(): void {
	if (typeof window === "undefined") return;
	try {
		localStorage.removeItem(LS_KEY);
	} catch {
		// ignore
	}
}
