"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { WorkDayEntry, WorkHoursState } from "@/lib/work-hours";
import { buildDefaultWeek, buildDefaultWeekEntry } from "@/lib/work-hours";
import { loadState, saveState } from "@/lib/work-hours/storage";

function getTodayStr(): string {
	const now = new Date();
	const y = now.getFullYear();
	const m = String(now.getMonth() + 1).padStart(2, "0");
	const d = String(now.getDate()).padStart(2, "0");
	return `${y}-${m}-${d}`;
}

function initialState(offset = 0): WorkHoursState {
	const entries = buildDefaultWeek(offset);
	const todayStr = getTodayStr();
	if (!entries[todayStr]) {
		entries[todayStr] = buildDefaultWeekEntry(todayStr);
	}
	return {
		entries,
		dailyTargetMinutes: 480,
		weeklyTargetMinutes: 2400,
		currentWeekOffset: offset,
		selectedDate: todayStr,
	};
}

export function useWorkHoursState() {
	const [state, setState] = useState<WorkHoursState>(() => {
		const loaded = loadState();
		return loaded || initialState(0);
	});

	const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		if (debounceRef.current) clearTimeout(debounceRef.current);
		debounceRef.current = setTimeout(() => {
			saveState(state);
		}, 300);
		return () => {
			if (debounceRef.current) clearTimeout(debounceRef.current);
		};
	}, [state]);

	const updateEntry = useCallback(
		(date: string, field: keyof WorkDayEntry, value: string | number) => {
			setState((prev) => {
				const existing = prev.entries[date] || buildDefaultWeekEntry(date);
				return {
					...prev,
					entries: {
						...prev.entries,
						[date]: { ...existing, [field]: value },
					},
				};
			});
		},
		[],
	);

	const updateEntryFields = useCallback(
		(date: string, fields: Partial<WorkDayEntry>) => {
			setState((prev) => {
				const existing = prev.entries[date] || buildDefaultWeekEntry(date);
				return {
					...prev,
					entries: {
						...prev.entries,
						[date]: { ...existing, ...fields },
					},
				};
			});
		},
		[],
	);

	const clearDay = useCallback((date: string) => {
		setState((prev) => ({
			...prev,
			entries: {
				...prev.entries,
				[date]: buildDefaultWeekEntry(date),
			},
		}));
	}, []);

	const selectDate = useCallback((date: string) => {
		setState((prev) => ({ ...prev, selectedDate: date }));
	}, []);

	const goToToday = useCallback(() => {
		const todayStr = getTodayStr();
		setState((prev) => {
			const entries = { ...prev.entries };
			if (!entries[todayStr]) {
				entries[todayStr] = buildDefaultWeekEntry(todayStr);
			}
			return {
				...prev,
				entries,
				selectedDate: todayStr,
			};
		});
	}, []);

	const setWeekOffset = useCallback((offset: number) => {
		setState((prev) => {
			const newEntries: Record<string, WorkDayEntry> = {};
			const dates = getWeekDatesArray(offset);
			for (const date of dates) {
				newEntries[date] = prev.entries[date] || buildDefaultWeekEntry(date);
			}
			return {
				...prev,
				entries: { ...prev.entries, ...newEntries },
				currentWeekOffset: offset,
			};
		});
	}, []);

	const goToThisWeek = useCallback(() => {
		const todayStr = getTodayStr();
		setState((prev) => {
			const newEntries: Record<string, WorkDayEntry> = {};
			const dates = getWeekDatesArray(0);
			for (const date of dates) {
				newEntries[date] = prev.entries[date] || buildDefaultWeekEntry(date);
			}
			const entries = { ...prev.entries, ...newEntries };
			if (!entries[todayStr]) {
				entries[todayStr] = buildDefaultWeekEntry(todayStr);
			}
			return {
				...prev,
				entries,
				currentWeekOffset: 0,
				selectedDate: todayStr,
			};
		});
	}, []);

	const getWeekEntries = useCallback(
		(dates: string[]): WorkDayEntry[] => {
			return dates.map((date) => {
				const existing = state.entries[date];
				if (existing) return existing;
				return buildDefaultWeekEntry(date);
			});
		},
		[state.entries],
	);

	const updateSettings = useCallback(
		(dailyTargetMinutes: number, weeklyTargetMinutes: number) => {
			setState((prev) => ({
				...prev,
				dailyTargetMinutes: Math.max(1, dailyTargetMinutes),
				weeklyTargetMinutes: Math.max(1, weeklyTargetMinutes),
			}));
		},
		[],
	);

	return {
		state,
		updateEntry,
		updateEntryFields,
		clearDay,
		selectDate,
		goToToday,
		setWeekOffset,
		goToThisWeek,
		getWeekEntries,
		updateSettings,
	};
}

function getWeekDatesArray(offset: number): string[] {
	const now = new Date();
	const day = now.getDay();
	const diff = -day;
	const sunday = new Date(now);
	sunday.setDate(sunday.getDate() + diff + offset * 7);
	sunday.setHours(0, 0, 0, 0);

	const dates: string[] = [];
	for (let i = 0; i < 7; i++) {
		const d = new Date(sunday);
		d.setDate(d.getDate() + i);
		const y = d.getFullYear();
		const m = String(d.getMonth() + 1).padStart(2, "0");
		const day = String(d.getDate()).padStart(2, "0");
		dates.push(`${y}-${m}-${day}`);
	}
	return dates;
}
