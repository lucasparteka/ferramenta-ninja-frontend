"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type DayClassification =
	| "normal"
	| "range-start"
	| "range-end"
	| "range"
	| "range-holiday"
	| "weekend"
	| "holiday"
	| "dim";

export type MiniCalendarProps = {
	year: number;
	month: number;
	startDate?: string;
	endDate?: string;
	holidayDates: Set<string>;
	considerSaturdays?: boolean;
	onPrevMonth: () => void;
	onNextMonth: () => void;
};

const WEEK_DAYS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

export function getMonthGrid(year: number, month: number): (number | null)[][] {
	// month is 0-indexed (0=jan, 4=mai, etc.)
	const firstDayOfMonth = new Date(year, month, 1);
	const lastDayOfMonth = new Date(year, month + 1, 0);
	const daysInMonth = lastDayOfMonth.getDate();

	// Day of week for the 1st: 0=sun, 1=mon, ..., 6=sat
	// We want sunday-start week: 0=sun, 1=mon, ..., 6=sat
	const jsDay = firstDayOfMonth.getDay(); // 0=sun, 1=mon, ..., 6=sat
	const sundayStartOffset = jsDay; // sun=0, mon=1, ..., sat=6

	const grid: (number | null)[][] = [];
	let currentWeek: (number | null)[] = [];
	let day = 1;

	// Fill leading blanks
	for (let i = 0; i < sundayStartOffset; i++) {
		currentWeek.push(null);
	}

	// Fill days
	while (day <= daysInMonth) {
		currentWeek.push(day);
		if (currentWeek.length === 7) {
			grid.push(currentWeek);
			currentWeek = [];
		}
		day++;
	}

	// Fill trailing blanks to complete the week
	while (currentWeek.length > 0 && currentWeek.length < 7) {
		currentWeek.push(null);
	}
	if (currentWeek.length === 7) {
		grid.push(currentWeek);
	}

	return grid;
}

export function classifyDay(
	dateStr: string,
	startDate: string | undefined,
	endDate: string | undefined,
	holidayDates: Set<string>,
	options: { considerSaturdays?: boolean },
): DayClassification {
	const [y, m, d] = dateStr.split("-").map(Number);
	const date = new Date(y, m - 1, d);
	const dayOfWeek = date.getDay();

	// Range classification takes precedence for start/end
	if (startDate && endDate) {
		if (dateStr === startDate) return "range-start";
		if (dateStr === endDate) return "range-end";
		if (dateStr > startDate && dateStr < endDate) {
			if (holidayDates.has(dateStr)) return "range-holiday";
			return "range";
		}
	}

	// Holiday
	if (holidayDates.has(dateStr)) return "holiday";

	// Weekend
	if (dayOfWeek === 0) return "weekend"; // Sunday always weekend
	if (dayOfWeek === 6 && !options.considerSaturdays) return "weekend"; // Saturday unless configured

	return "normal";
}

export function getCalendarMonthOffset(
	year: number,
	month: number,
	direction: 1 | -1,
): { year: number; month: number } {
	const newMonth = month + direction;
	if (newMonth > 11) return { year: year + 1, month: 0 };
	if (newMonth < 0) return { year: year - 1, month: 11 };
	return { year, month: newMonth };
}

export function MiniCalendar({
	year,
	month,
	startDate,
	endDate,
	holidayDates,
	considerSaturdays,
	onPrevMonth,
	onNextMonth,
}: MiniCalendarProps) {
	const grid = getMonthGrid(year, month);
	const monthName = new Date(year, month, 1).toLocaleDateString("pt-BR", {
		month: "long",
		year: "numeric",
	});

	return (
		<div className="flex flex-col">
			{/* Header */}
			<div className="flex items-center gap-2 mb-3">
				<button
					type="button"
					onClick={onPrevMonth}
					className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-muted-foreground hover:bg-accent transition-colors"
					aria-label="Mês anterior"
				>
					<ChevronLeft className="h-3.5 w-3.5" />
				</button>
				<div className="flex-1 text-center text-sm font-semibold capitalize">
					{monthName}
				</div>
				<button
					type="button"
					onClick={onNextMonth}
					className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-muted-foreground hover:bg-accent transition-colors"
					aria-label="Próximo mês"
				>
					<ChevronRight className="h-3.5 w-3.5" />
				</button>
			</div>

			{/* Weekday headers */}
			<div className="grid grid-cols-7 gap-1 mb-1">
				{WEEK_DAYS.map((d) => (
					<div
						key={d}
						className="text-center text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"
					>
						{d}
					</div>
				))}
			</div>

			{/* Days grid */}
			<div className="grid grid-cols-7 gap-1">
				{grid.flat().map((day, index) => {
					if (day === null) {
						return <div key={`empty-${index}`} className="aspect-square" />;
					}

					const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
					const classification = classifyDay(
						dateStr,
						startDate,
						endDate,
						holidayDates,
						{ considerSaturdays },
					);

					return (
						<DayCell key={dateStr} day={day} classification={classification} />
					);
				})}
			</div>
		</div>
	);
}

function DayCell({
	day,
	classification,
}: {
	day: number;
	classification: DayClassification;
}) {
	const isHoliday = classification === "holiday";
	const isRangeHoliday = classification === "range-holiday";
	const isRangeStart = classification === "range-start";
	const isRangeEnd = classification === "range-end";
	const isInRange =
		classification === "range" || isRangeStart || isRangeEnd || isRangeHoliday;
	const isWeekend = classification === "weekend";
	const isRangeSolid = isRangeStart || isRangeEnd;

	return (
		<div
			className={cn(
				"relative flex items-center justify-center rounded-md text-xs font-medium select-none",
				"aspect-square",
				isRangeSolid && "bg-primary text-primary-foreground",
				isRangeHoliday &&
					"bg-destructive/15 text-destructive border border-destructive/20",
				isInRange &&
					!isRangeSolid &&
					!isRangeHoliday &&
					"bg-primary/15 text-primary",
				isWeekend && !isInRange && "bg-muted text-muted-foreground",
				!isInRange && !isWeekend && "text-foreground",
			)}
		>
			{day}
			{(isHoliday || isRangeHoliday) && !isRangeSolid && (
				<span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-destructive" />
			)}
		</div>
	);
}
