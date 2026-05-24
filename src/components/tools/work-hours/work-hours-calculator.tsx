"use client";

import { useMemo } from "react";
import { buildDefaultWeekEntry } from "@/lib/work-hours";
import { DailyEntryPane } from "./daily-entry-pane";
import { useWorkHoursState } from "./use-work-hours-state";
import { WeekSummaryPane } from "./week-summary-pane";

export function WorkHoursCalculator() {
	const {
		state,
		updateEntry,
		updateSettings,
		clearDay,
		selectDate,
		goToToday,
		setWeekOffset,
		goToThisWeek,
	} = useWorkHoursState();

	const selectedEntry = useMemo(
		() =>
			state.entries[state.selectedDate] ||
			buildDefaultWeekEntry(state.selectedDate),
		[state.entries, state.selectedDate],
	);

	return (
		<div className="flex flex-col gap-3.5">
			<DailyEntryPane
				entry={selectedEntry}
				dailyTargetMinutes={state.dailyTargetMinutes}
				weeklyTargetMinutes={state.weeklyTargetMinutes}
				onUpdate={updateEntry}
				onClear={clearDay}
				onUpdateSettings={updateSettings}
			/>
			<WeekSummaryPane
				entries={state.entries}
				dailyTargetMinutes={state.dailyTargetMinutes}
				weeklyTargetMinutes={state.weeklyTargetMinutes}
				weekOffset={state.currentWeekOffset}
				selectedDate={state.selectedDate}
				onPrevWeek={() => setWeekOffset(state.currentWeekOffset - 1)}
				onNextWeek={() => setWeekOffset(state.currentWeekOffset + 1)}
				onThisWeek={goToThisWeek}
				onSelectDay={selectDate}
				onGoToToday={goToToday}
			/>
		</div>
	);
}
