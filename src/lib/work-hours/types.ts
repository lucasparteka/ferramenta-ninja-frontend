export type TimeString = string;

export type DayEntry = {
	day: string;
	startTime: TimeString;
	endTime: TimeString;
	breakMinutes: number;
};

export type DayResult = {
	day: string;
	totalMinutes: number;
	formatted: string;
};

export type WeekResult = {
	days: DayResult[];
	weeklyTotalMinutes: number;
	weeklyTotalFormatted: string;
	dailyAverageMinutes: number;
	dailyAverageFormatted: string;
	monthlyEstimateMinutes: number;
	monthlyEstimateFormatted: string;
};

export type DayStatus = "worked" | "holiday" | "empty" | "in-progress";

export type WorkDayEntry = {
	id: string;
	date: string;
	in1: TimeString;
	out1: TimeString;
	in2: TimeString;
	out2: TimeString;
	breakMinutes: number;
	isHoliday: boolean;
	holidayName: string;
};

export type WorkDayResult = {
	id: string;
	date: string;
	dayLabel: string;
	dateLabel: string;
	in1: string;
	out1: string;
	in2: string;
	out2: string;
	breakMinutes: number;
	breakFormatted: string;
	totalMinutes: number;
	formatted: string;
	bankMinutes: number;
	bankFormatted: string;
	status: DayStatus;
};

export type WorkWeekResult = {
	days: WorkDayResult[];
	weekLabel: string;
	weeklyTotalMinutes: number;
	weeklyTotalFormatted: string;
	daysWorked: number;
	holidaysCount: number;
	bankTotalMinutes: number;
	bankTotalFormatted: string;
	dailyAverageMinutes: number;
	dailyAverageFormatted: string;
	monthlyEstimateMinutes: number;
	monthlyEstimateFormatted: string;
};

export type WorkHoursState = {
	entries: Record<string, WorkDayEntry>;
	dailyTargetMinutes: number;
	weeklyTargetMinutes: number;
	currentWeekOffset: number;
	selectedDate: string;
};
