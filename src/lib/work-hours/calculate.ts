import type {
	DayEntry,
	DayResult,
	WeekResult,
	WorkDayEntry,
	WorkDayResult,
	WorkWeekResult,
} from "./types";
import { getAllHolidaysForYear } from "@/lib/date/holidays";

export function parseTime(time: string): number {
	const parts = time.split(":");
	const hours = Number.parseInt(parts[0], 10);
	const minutes = Number.parseInt(parts[1], 10);
	if (Number.isNaN(hours) || Number.isNaN(minutes)) return 0;
	return hours * 60 + minutes;
}

export function parseTimeSafe(time: string): number {
	if (!time || !/^\d{1,2}:\d{2}$/.test(time)) return 0;
	return parseTime(time);
}

export function calculateDayMinutes(
	start: string,
	end: string,
	breakMinutes: number,
): number {
	const startMin = parseTimeSafe(start);
	const endMin = parseTimeSafe(end);
	if (startMin === 0 && endMin === 0) return 0;
	if (endMin < startMin) return 0;
	const total = endMin - startMin - breakMinutes;
	return Math.max(total, 0);
}

export function formatMinutes(minutes: number): string {
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	if (h === 0) return `${m}min`;
	if (m === 0) return `${h}h`;
	return `${h}h ${m}min`;
}

export function formatMinutesLong(minutes: number): string {
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	if (h === 0) return `${String(m).padStart(2, "0")}min`;
	if (m === 0) return `${h}h`;
	return `${h}h ${String(m).padStart(2, "0")}min`;
}

export function formatDecimal(minutes: number): string {
	return (minutes / 60).toFixed(2);
}

export function calculateDay(entry: DayEntry): DayResult {
	const totalMinutes = calculateDayMinutes(
		entry.startTime,
		entry.endTime,
		entry.breakMinutes,
	);
	return {
		day: entry.day,
		totalMinutes,
		formatted: formatMinutes(totalMinutes),
	};
}

export function calculateWeek(entries: DayEntry[]): WeekResult {
	const days = entries.map(calculateDay);
	const weeklyTotalMinutes = days.reduce((acc, d) => acc + d.totalMinutes, 0);
	const daysWorked = days.filter((d) => d.totalMinutes > 0).length;
	const dailyAverageMinutes =
		daysWorked > 0 ? Math.round(weeklyTotalMinutes / daysWorked) : 0;
	const monthlyEstimateMinutes =
		daysWorked > 0
			? Math.round(((weeklyTotalMinutes / daysWorked) * 21.67 * daysWorked) / 5)
			: 0;

	return {
		days,
		weeklyTotalMinutes,
		weeklyTotalFormatted: formatMinutes(weeklyTotalMinutes),
		dailyAverageMinutes,
		dailyAverageFormatted: formatMinutes(dailyAverageMinutes),
		monthlyEstimateMinutes,
		monthlyEstimateFormatted: formatMinutes(monthlyEstimateMinutes),
	};
}

export function calcBreakDuration(out1: string, in2: string): number {
	if (!out1 || !in2) return 0;
	const outMin = parseTimeSafe(out1);
	const inMin = parseTimeSafe(in2);
	if (outMin === 0 || inMin === 0) return 0;
	if (inMin < outMin) return 0;
	return inMin - outMin;
}

export function calculateDayMinutesV2(
	in1: string,
	out1: string,
	in2: string,
	out2: string,
	breakMinutes: number,
): number {
	const p1Start = parseTimeSafe(in1);
	const p1End = parseTimeSafe(out1);
	const p2Start = parseTimeSafe(in2);
	const p2End = parseTimeSafe(out2);

	let total = 0;

	if (p1Start > 0 && p1End > 0 && p1End > p1Start) {
		total += p1End - p1Start;
	}

	if (p2Start > 0 && p2End > 0 && p2End > p2Start) {
		total += p2End - p2Start;
	} else if (p1Start > 0 && p2End > 0 && p2End > p1Start && p1End === 0) {
		total += p2End - p1Start;
	}

	const breakMin = breakMinutes > 0 ? breakMinutes : 0;
	total = Math.max(total - breakMin, 0);

	return total;
}

export function calculateBankMinutes(
	totalMinutes: number,
	dailyTargetMinutes: number,
): number {
	return totalMinutes - dailyTargetMinutes;
}

export function formatBank(minutes: number): string {
	if (minutes === 0) return "0h 00";
	const abs = Math.abs(minutes);
	const h = Math.floor(abs / 60);
	const m = abs % 60;
	const sign = minutes > 0 ? "+" : "\u2212";
	return `${sign}${h}h ${String(m).padStart(2, "0")}min`;
}

const DAY_LABELS: Record<number, string> = {
	0: "Dom",
	1: "Seg",
	2: "Ter",
	3: "Qua",
	4: "Qui",
	5: "Sex",
	6: "Sáb",
};

const MONTH_LABELS = [
	"jan",
	"fev",
	"mar",
	"abr",
	"mai",
	"jun",
	"jul",
	"ago",
	"set",
	"out",
	"nov",
	"dez",
];

export function parseDateInput(str: string): Date | null {
	if (!str) return null;
	const [y, m, d] = str.split("-").map(Number);
	if (!y || !m || !d) return null;
	const date = new Date(y, m - 1, d);
	if (
		date.getFullYear() !== y ||
		date.getMonth() !== m - 1 ||
		date.getDate() !== d
	) {
		return null;
	}
	return date;
}

export function getDayLabel(dateStr: string): string {
	const date = parseDateInput(dateStr);
	if (!date) return "";
	return DAY_LABELS[date.getDay()] || "";
}

export function getDateLabel(dateStr: string): string {
	const date = parseDateInput(dateStr);
	if (!date) return "";
	const day = date.getDate();
	const month = MONTH_LABELS[date.getMonth()];
	return `${day} ${month}`;
}

export function isToday(dateStr: string): boolean {
	const date = parseDateInput(dateStr);
	if (!date) return false;
	const now = new Date();
	return (
		date.getFullYear() === now.getFullYear() &&
		date.getMonth() === now.getMonth() &&
		date.getDate() === now.getDate()
	);
}

export function getSunday(date: Date): Date {
	const d = new Date(date);
	const day = d.getDay();
	const diff = -day;
	d.setDate(d.getDate() + diff);
	d.setHours(0, 0, 0, 0);
	return d;
}

export function getWeekDates(offset: number): string[] {
	const sunday = getSunday(new Date());
	sunday.setDate(sunday.getDate() + offset * 7);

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

export function getWeekNumber(date: Date): number {
	const d = new Date(date);
	d.setHours(0, 0, 0, 0);
	d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
	const jan1 = new Date(d.getFullYear(), 0, 1);
	const daysDiff = Math.floor(
		(d.getTime() - jan1.getTime()) / (24 * 60 * 60 * 1000),
	);
	return 1 + Math.floor((daysDiff + jan1.getDay() + 1) / 7);
}

export function getWeekLabel(dates: string[]): string {
	if (dates.length === 0) return "";
	const first = parseDateInput(dates[0]);
	const last = parseDateInput(dates[dates.length - 1]);
	if (!first || !last) return "";
	const weekNum = getWeekNumber(first);
	const firstLabel = `${first.getDate()} ${MONTH_LABELS[first.getMonth()]}`;
	const lastLabel = `${last.getDate()} ${MONTH_LABELS[last.getMonth()]}`;

	if (first.getMonth() !== last.getMonth()) {
		return `Semana ${weekNum} · ${firstLabel} a ${lastLabel}`;
	}
	return `Semana ${weekNum} · ${firstLabel} a ${lastLabel}`;
}

export function isHolidayDate(
	dateStr: string,
	includeOptional = false,
): { isHoliday: boolean; name: string } {
	const date = parseDateInput(dateStr);
	if (!date) return { isHoliday: false, name: "" };
	const year = date.getFullYear();
	const holidays = getAllHolidaysForYear(year, includeOptional);
	const holiday = holidays.find((h) => h.date === dateStr);
	if (holiday) return { isHoliday: true, name: holiday.name };
	return { isHoliday: false, name: "" };
}

export function buildDefaultWeekEntry(date: string): WorkDayEntry {
	const { isHoliday, name } = isHolidayDate(date);
	const today = isToday(date);
	return {
		id: date,
		date,
		in1: today ? "" : "",
		out1: "",
		in2: "",
		out2: "",
		breakMinutes: 0,
		isHoliday,
		holidayName: name,
	};
}

export function buildDefaultWeek(offset: number): Record<string, WorkDayEntry> {
	const dates = getWeekDates(offset);
	const entries: Record<string, WorkDayEntry> = {};
	for (const date of dates) {
		entries[date] = buildDefaultWeekEntry(date);
	}
	return entries;
}

export function calculateDayResultV2(
	entry: WorkDayEntry,
	dailyTargetMinutes: number,
): WorkDayResult {
	const totalMinutes = entry.isHoliday
		? 0
		: calculateDayMinutesV2(
				entry.in1,
				entry.out1,
				entry.in2,
				entry.out2,
				entry.breakMinutes,
			);

	const autoBreak = calcBreakDuration(entry.out1, entry.in2);
	const effectiveBreak =
		entry.breakMinutes > 0 ? entry.breakMinutes : autoBreak;

	const bankMinutes = calculateBankMinutes(totalMinutes, dailyTargetMinutes);

	let status: WorkDayResult["status"] = "empty";
	if (entry.isHoliday) status = "holiday";
	else if (totalMinutes > 0) status = "worked";

	return {
		id: entry.id,
		date: entry.date,
		dayLabel: getDayLabel(entry.date),
		dateLabel: getDateLabel(entry.date),
		in1: entry.isHoliday ? "" : entry.in1,
		out1: entry.isHoliday ? "" : entry.out1,
		in2: entry.isHoliday ? "" : entry.in2,
		out2: entry.isHoliday ? "" : entry.out2,
		breakMinutes: effectiveBreak,
		breakFormatted: formatMinutes(effectiveBreak),
		totalMinutes,
		formatted: entry.isHoliday
			? "feriado"
			: totalMinutes > 0
				? formatMinutesLong(totalMinutes)
				: "\u2014",
		bankMinutes,
		bankFormatted: totalMinutes > 0 ? formatBank(bankMinutes) : "",
		status,
	};
}

export function calculateWeekResultV2(
	entries: Record<string, WorkDayEntry>,
	weekDates: string[],
	dailyTargetMinutes: number,
	weeklyTargetMinutes: number,
): WorkWeekResult {
	const days = weekDates
		.map((date) => {
			const entry = entries[date];
			if (entry) return calculateDayResultV2(entry, dailyTargetMinutes);
			return null;
		})
		.filter((d): d is WorkDayResult => d !== null);

	const weeklyTotalMinutes = days.reduce(
		(acc, d) => acc + (d.status === "worked" ? d.totalMinutes : 0),
		0,
	);
	const daysWorked = days.filter((d) => d.status === "worked").length;
	const holidaysCount = days.filter((d) => d.status === "holiday").length;
	const bankTotalMinutes = days.reduce(
		(acc, d) => acc + (d.status === "worked" ? d.bankMinutes : 0),
		0,
	);
	const dailyAverageMinutes =
		daysWorked > 0 ? Math.round(weeklyTotalMinutes / daysWorked) : 0;
	const monthlyEstimateMinutes =
		daysWorked > 0 ? Math.round((weeklyTotalMinutes / daysWorked) * 21.67) : 0;

	return {
		days,
		weekLabel: getWeekLabel(weekDates),
		weeklyTotalMinutes,
		weeklyTotalFormatted: formatMinutesLong(weeklyTotalMinutes),
		daysWorked,
		holidaysCount,
		bankTotalMinutes,
		bankTotalFormatted: formatBank(bankTotalMinutes),
		dailyAverageMinutes,
		dailyAverageFormatted: formatMinutes(dailyAverageMinutes),
		monthlyEstimateMinutes,
		monthlyEstimateFormatted: formatMinutes(monthlyEstimateMinutes),
	};
}

export function getWeekProgress(
	entries: Record<string, WorkDayEntry>,
	weekDates: string[],
	dailyTargetMinutes: number,
): { target: number; worked: number; percentage: number } {
	const target = weekDates.length * dailyTargetMinutes;
	const worked = weekDates.reduce((acc, date) => {
		const entry = entries[date];
		if (!entry || entry.isHoliday) return acc;
		return (
			acc +
			calculateDayMinutesV2(
				entry.in1,
				entry.out1,
				entry.in2,
				entry.out2,
				entry.breakMinutes,
			)
		);
	}, 0);
	return {
		target,
		worked,
		percentage: target > 0 ? Math.round((worked / target) * 100) : 0,
	};
}
