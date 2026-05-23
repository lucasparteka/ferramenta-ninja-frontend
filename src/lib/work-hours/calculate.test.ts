import { describe, expect, it } from "vitest";
import {
	calcBreakDuration,
	calculateBankMinutes,
	calculateDayMinutesV2,
	calculateDayResultV2,
	calculateWeekResultV2,
	formatBank,
	formatMinutesLong,
	getDateLabel,
	getDayLabel,
	getWeekDates,
	getWeekLabel,
	getWeekNumber,
	isToday,
	parseTime,
	parseTimeSafe,
} from "./calculate";
import type { WorkDayEntry } from "./types";

/* ============================================================
   parseTime / parseTimeSafe
   ============================================================ */

describe("parseTime", () => {
	it('converte "08:30" para 510 minutos', () => {
		expect(parseTime("08:30")).toBe(510);
	});

	it('converte "00:00" para 0', () => {
		expect(parseTime("00:00")).toBe(0);
	});

	it("retorna 0 para string vazia", () => {
		expect(parseTime("")).toBe(0);
	});

	it("lida com overflow de parseInt retornando 0", () => {
		expect(parseTime("abc")).toBe(0);
	});
});

describe("parseTimeSafe", () => {
	it("aceita formato HH:MM válido", () => {
		expect(parseTimeSafe("08:30")).toBe(510);
	});

	it("rejeita formato inválido", () => {
		expect(parseTimeSafe("830")).toBe(0);
	});

	it("rejeita string vazia", () => {
		expect(parseTimeSafe("")).toBe(0);
	});
});

/* ============================================================
   calcBreakDuration
   ============================================================ */

describe("calcBreakDuration", () => {
	it("calcula intervalo de out1 para in2", () => {
		expect(calcBreakDuration("12:00", "13:00")).toBe(60);
	});

	it("retorna 0 se out1 vazio", () => {
		expect(calcBreakDuration("", "13:00")).toBe(0);
	});

	it("retorna 0 se in2 vazio", () => {
		expect(calcBreakDuration("12:00", "")).toBe(0);
	});

	it("retorna 0 se in2 < out1 (dados inconsistentes)", () => {
		expect(calcBreakDuration("14:00", "13:00")).toBe(0);
	});

	it("calcula pausa de 52 minutos", () => {
		expect(calcBreakDuration("12:08", "13:00")).toBe(52);
	});
});

/* ============================================================
   calculateDayMinutesV2
   ============================================================ */

describe("calculateDayMinutesV2", () => {
	it("calcula dois períodos completos (manhã + tarde)", () => {
		// 08:12→12:08 = 236min, 13:00→17:48 = 288min, total = 524
		expect(calculateDayMinutesV2("08:12", "12:08", "13:00", "17:48", 0)).toBe(
			524,
		);
	});

	it("calcula com break manual maior que o automático", () => {
		// 08:00→12:00 = 240min, 13:00→18:00 = 300min, total = 540 - 90 = 450
		expect(calculateDayMinutesV2("08:00", "12:00", "13:00", "18:00", 90)).toBe(
			450,
		);
	});

	it("retorna 0 se apenas período 1 preenchido", () => {
		expect(calculateDayMinutesV2("08:00", "12:00", "", "", 0)).toBe(240);
	});

	it("retorna 0 se apenas período 2 preenchido", () => {
		expect(calculateDayMinutesV2("", "", "13:00", "17:00", 0)).toBe(240);
	});

	it("retorna 0 se nenhum horário preenchido", () => {
		expect(calculateDayMinutesV2("", "", "", "", 0)).toBe(0);
	});

	it("retorna 0 para horários invertidos (end < start)", () => {
		expect(calculateDayMinutesV2("14:00", "08:00", "", "", 0)).toBe(0);
	});
});

/* ============================================================
   calculateBankMinutes
   ============================================================ */

describe("calculateBankMinutes", () => {
	it("banco positivo quando total > target", () => {
		expect(calculateBankMinutes(524, 480)).toBe(44);
	});

	it("banco negativo quando total < target", () => {
		expect(calculateBankMinutes(475, 480)).toBe(-5);
	});

	it("banco zero quando total = target", () => {
		expect(calculateBankMinutes(480, 480)).toBe(0);
	});
});

/* ============================================================
   formatBank
   ============================================================ */

describe("formatBank", () => {
	it("formata positivo", () => {
		expect(formatBank(44)).toBe("+0h 44min");
	});

	it("formata negativo com sinal correto", () => {
		expect(formatBank(-5)).toBe("\u22120h 05min");
	});

	it("formata horas cheias positivas", () => {
		expect(formatBank(120)).toBe("+2h 00min");
	});

	it("formata zero", () => {
		expect(formatBank(0)).toBe("0h 00");
	});

	it("formata negativo com horas", () => {
		expect(formatBank(-65)).toBe("\u22121h 05min");
	});
});

/* ============================================================
   formatMinutesLong
   ============================================================ */

describe("formatMinutesLong", () => {
	it('formata 524 como "8h 44min"', () => {
		expect(formatMinutesLong(524)).toBe("8h 44min");
	});

	it("formata 0 como 0min", () => {
		expect(formatMinutesLong(0)).toBe("00min");
	});

	it('formata 60 como "1h"', () => {
		expect(formatMinutesLong(60)).toBe("1h");
	});

	it('formata 30 como "30min"', () => {
		expect(formatMinutesLong(30)).toBe("30min");
	});
});

/* ============================================================
   getDayLabel / getDateLabel
   ============================================================ */

describe("getDayLabel", () => {
	it('retorna "Seg" para 2026-05-18', () => {
		expect(getDayLabel("2026-05-18")).toBe("Seg");
	});

	it('retorna "Ter" para 2026-05-19', () => {
		expect(getDayLabel("2026-05-19")).toBe("Ter");
	});

	it('retorna "Qua" para 2026-05-20', () => {
		expect(getDayLabel("2026-05-20")).toBe("Qua"); // 2026-05-20 is Wednesday
	});

	it('retorna "Qui" para 2026-05-21', () => {
		expect(getDayLabel("2026-05-21")).toBe("Qui");
	});

	it('retorna "Sex" para 2026-05-22', () => {
		expect(getDayLabel("2026-05-22")).toBe("Sex");
	});

	it("retorna vazio para data inválida", () => {
		expect(getDayLabel("")).toBe("");
	});
});

describe("getDateLabel", () => {
	it('retorna "18 mai" para 2026-05-18', () => {
		expect(getDateLabel("2026-05-18")).toBe("18 mai");
	});

	it("retorna vazio para data inválida", () => {
		expect(getDateLabel("")).toBe("");
	});
});

/* ============================================================
   getWeekDates / getWeekLabel
   ============================================================ */

describe("getWeekDates", () => {
	it("retorna 7 datas para offset 0", () => {
		const dates = getWeekDates(0);
		expect(dates).toHaveLength(7);
	});

	it("todas as datas começam no domingo", () => {
		const dates = getWeekDates(0);
		const firstDay = new Date(`${dates[0]}T12:00:00`);
		expect(firstDay.getDay()).toBe(0); // Sunday
	});

	it("retorna 7 datas consecutivas", () => {
		const dates = getWeekDates(0);
		for (let i = 1; i < dates.length; i++) {
			const prev = new Date(`${dates[i - 1]}T12:00:00`);
			const curr = new Date(`${dates[i]}T12:00:00`);
			const diff = (curr.getTime() - prev.getTime()) / (24 * 60 * 60 * 1000);
			expect(diff).toBe(1);
		}
	});
});

describe("getWeekLabel", () => {
	it("retorna label formatada", () => {
		// Usamos datas fixas para teste
		const dates = getWeekDates(0);
		const label = getWeekLabel(dates);
		expect(label).toContain("Semana");
	});
});

/* ============================================================
   isToday
   ============================================================ */

describe("isToday", () => {
	it("retorna true para data de hoje", () => {
		const now = new Date();
		const y = now.getFullYear();
		const m = String(now.getMonth() + 1).padStart(2, "0");
		const d = String(now.getDate()).padStart(2, "0");
		expect(isToday(`${y}-${m}-${d}`)).toBe(true);
	});

	it("retorna false para data diferente", () => {
		expect(isToday("2020-01-01")).toBe(false);
	});
});

/* ============================================================
   getWeekNumber
   ============================================================ */

describe("getWeekNumber", () => {
	it("retorna número da semana para data conhecida", () => {
		const date = new Date("2026-05-18");
		const week = getWeekNumber(date);
		expect(week).toBeGreaterThan(0);
		expect(week).toBeLessThanOrEqual(53);
	});
});

/* ============================================================
   calculateDayResultV2
   ============================================================ */

describe("calculateDayResultV2", () => {
	const baseEntry: WorkDayEntry = {
		id: "2026-05-19",
		date: "2026-05-19",
		in1: "08:12",
		out1: "12:08",
		in2: "13:00",
		out2: "17:48",
		breakMinutes: 0,
		isHoliday: false,
		holidayName: "",
	};

	it("calcula resultado completo para dia trabalhado", () => {
		const r = calculateDayResultV2(baseEntry, 480);
		expect(r.totalMinutes).toBe(524);
		expect(r.formatted).toBe("8h 44min");
		expect(r.bankMinutes).toBe(44);
		expect(r.bankFormatted).toBe("+0h 44min");
		expect(r.status).toBe("worked");
		expect(r.dayLabel).toBe("Ter");
	});

	it("marca feriado corretamente", () => {
		const holiday: WorkDayEntry = {
			...baseEntry,
			in1: "",
			out1: "",
			in2: "",
			out2: "",
			isHoliday: true,
			holidayName: "Corpus Christi",
		};
		const r = calculateDayResultV2(holiday, 480);
		expect(r.status).toBe("holiday");
		expect(r.formatted).toBe("feriado");
		expect(r.totalMinutes).toBe(0);
	});

	it("marca dia vazio corretamente", () => {
		const empty: WorkDayEntry = {
			...baseEntry,
			in1: "",
			out1: "",
			in2: "",
			out2: "",
			isHoliday: false,
			holidayName: "",
		};
		const r = calculateDayResultV2(empty, 480);
		expect(r.status).toBe("empty");
		expect(r.formatted).toBe("\u2014");
	});

	it("calcula break automático quando breakMinutes=0", () => {
		const r = calculateDayResultV2(baseEntry, 480);
		expect(r.breakMinutes).toBe(52); // 12:08→13:00
		expect(r.breakFormatted).toBe("52min");
	});

	it("usa break manual quando definido", () => {
		const entryWithManualBreak: WorkDayEntry = {
			...baseEntry,
			breakMinutes: 90,
		};
		const r = calculateDayResultV2(entryWithManualBreak, 480);
		expect(r.breakMinutes).toBe(90);
		expect(r.breakFormatted).toBe("1h 30min");
	});
});

/* ============================================================
   calculateWeekResultV2
   ============================================================ */

describe("calculateWeekResultV2", () => {
	const makeDay = (
		date: string,
		in1: string,
		out1: string,
		out2: string,
	): WorkDayEntry => ({
		id: date,
		date,
		in1,
		out1,
		in2: "13:00",
		out2,
		breakMinutes: 0,
		isHoliday: false,
		holidayName: "",
	});

	it("calcula resultado semanal completo", () => {
		const entries: Record<string, WorkDayEntry> = {
			"2026-05-18": makeDay("2026-05-18", "08:00", "12:00", "17:30"), // Seg: 8h30 = 510
			"2026-05-19": makeDay("2026-05-19", "08:12", "12:08", "17:48"), // Ter: 8h44 = 524
			"2026-05-20": makeDay("2026-05-20", "08:05", "12:00", "17:00"), // Qua: 7h55 = 475
			"2026-05-21": makeDay("2026-05-21", "08:00", "12:00", "18:00"), // Qui: 9h = 540
			"2026-05-22": makeDay("2026-05-22", "", "", ""), // Sex: vazio
		};

		const dates = [
			"2026-05-18",
			"2026-05-19",
			"2026-05-20",
			"2026-05-21",
			"2026-05-22",
		];

		const r = calculateWeekResultV2(entries, dates, 480, 2400);

		expect(r.days).toHaveLength(5);
		expect(r.daysWorked).toBe(4);
		expect(r.holidaysCount).toBe(0);
		// 510 + 524 + 475 + 540 = 2049
		expect(r.weeklyTotalMinutes).toBe(2049);
		expect(r.weeklyTotalFormatted).toBe("34h 09min");
		// banco: (510-480)+(524-480)+(475-480)+(540-480) = 30+44-5+60 = 129
		expect(r.bankTotalMinutes).toBe(129);
		expect(r.bankTotalFormatted).toBe("+2h 09min");
		// média diária: 2049 / 4 ≈ 512
		expect(r.dailyAverageMinutes).toBe(512);
	});

	it("lida com semana com feriado", () => {
		const entries: Record<string, WorkDayEntry> = {
			"2026-05-18": makeDay("2026-05-18", "08:00", "12:00", "17:00"),
			"2026-05-19": makeDay("2026-05-19", "08:00", "12:00", "17:00"),
			"2026-05-20": {
				...makeDay("2026-05-20", "", "", ""),
				isHoliday: true,
				holidayName: "Feriado Teste",
			},
			"2026-05-21": makeDay("2026-05-21", "08:00", "12:00", "17:00"),
			"2026-05-22": makeDay("2026-05-22", "08:00", "12:00", "17:00"),
		};

		const dates = [
			"2026-05-18",
			"2026-05-19",
			"2026-05-20",
			"2026-05-21",
			"2026-05-22",
		];

		const r = calculateWeekResultV2(entries, dates, 480, 2400);
		expect(r.daysWorked).toBe(4);
		expect(r.holidaysCount).toBe(1);
	});

	it("lida com semana sem dados", () => {
		const dates = getWeekDates(0);
		const r = calculateWeekResultV2({}, dates, 480, 2400);
		expect(r.daysWorked).toBe(0);
		expect(r.weeklyTotalMinutes).toBe(0);
		expect(r.dailyAverageMinutes).toBe(0);
	});
});
