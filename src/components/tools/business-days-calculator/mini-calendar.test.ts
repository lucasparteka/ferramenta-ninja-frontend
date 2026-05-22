import { describe, expect, it } from "vitest";
import {
	classifyDay,
	getCalendarMonthOffset,
	getMonthGrid,
	type DayClassification,
} from "./mini-calendar";

describe("getMonthGrid", () => {
	it("gera grid para maio 2026 (começa na sexta) com domingo-start", () => {
		// Maio 2026: dia 1 é sexta-feira. Sunday-start: dom=0, seg=1, ter=2, qua=3, qui=4, sex=5, sáb=6
		// Precisa de 5 células vazias (dom a qui), depois 1..31
		const grid = getMonthGrid(2026, 4); // month 4 = maio (0-indexed)
		const firstWeek = grid[0];
		expect(firstWeek[0]).toBeNull(); // dom
		expect(firstWeek[1]).toBeNull(); // seg
		expect(firstWeek[2]).toBeNull(); // ter
		expect(firstWeek[3]).toBeNull(); // qua
		expect(firstWeek[4]).toBeNull(); // qui
		expect(firstWeek[5]).toBe(1); // sex
		expect(firstWeek[6]).toBe(2); // sáb
	});

	it("maio 2026 tem 6 semanas (31 dias + 5 offset = 36 = 6 semanas)", () => {
		const grid = getMonthGrid(2026, 4);
		// 5 vazias + 31 = 36. 36/7 = 5 semanas + 1 dia → 6 semanas
		expect(grid.length).toBe(6);
		// Última semana deve ter os dias finais
		const lastWeek = grid[grid.length - 1];
		expect(lastWeek[0]).toBe(31); // dom (último dia)
		// Preenchimento para completar semana
		expect(lastWeek[1]).toBeNull();
	});

	it("fevereiro 2026 começa num domingo", () => {
		// Fev 2026: 1 de fev é domingo
		const grid = getMonthGrid(2026, 1);
		const firstWeek = grid[0];
		// Sunday-start: domingo é a primeira coluna (índice 0)
		expect(firstWeek[0]).toBe(1); // dom
		expect(firstWeek[1]).toBe(2); // seg
	});

	it("fevereiro 2028 (bissexto) tem 29 dias", () => {
		const grid = getMonthGrid(2028, 1);
		const days: number[] = [];
		for (const week of grid) {
			for (const d of week) {
				if (d !== null) days.push(d);
			}
		}
		expect(days.length).toBe(29);
		expect(days[days.length - 1]).toBe(29);
	});
});

describe("classifyDay", () => {
	const holidays = new Set(["2026-05-01", "2026-05-21"]);

	it("classifica dia útil normal fora do range", () => {
		const c = classifyDay("2026-05-05", undefined, undefined, holidays, {});
		expect(c).toBe("normal");
	});

	it("classifica início do range", () => {
		const c = classifyDay(
			"2026-05-05",
			"2026-05-05",
			"2026-05-10",
			holidays,
			{},
		);
		expect(c).toBe("range-start");
	});

	it("classifica fim do range", () => {
		const c = classifyDay(
			"2026-05-10",
			"2026-05-05",
			"2026-05-10",
			holidays,
			{},
		);
		expect(c).toBe("range-end");
	});

	it("classifica dia dentro do range", () => {
		const c = classifyDay(
			"2026-05-07",
			"2026-05-05",
			"2026-05-10",
			holidays,
			{},
		);
		expect(c).toBe("range");
	});

	it("classifica fim de semana (sábado)", () => {
		// 2026-05-02 é sábado
		const c = classifyDay("2026-05-02", undefined, undefined, holidays, {});
		expect(c).toBe("weekend");
	});

	it("classifica fim de semana (domingo)", () => {
		// 2026-05-03 é domingo
		const c = classifyDay("2026-05-03", undefined, undefined, holidays, {});
		expect(c).toBe("weekend");
	});

	it("com considerSaturdays, sábado é normal", () => {
		const c = classifyDay("2026-05-02", undefined, undefined, holidays, {
			considerSaturdays: true,
		});
		expect(c).toBe("normal");
	});

	it("classifica feriado", () => {
		const c = classifyDay("2026-05-01", undefined, undefined, holidays, {});
		expect(c).toBe("holiday");
	});

	it("range-start tem precedência sobre holiday", () => {
		// 01/05 é feriado E início do range
		const c = classifyDay(
			"2026-05-01",
			"2026-05-01",
			"2026-05-10",
			holidays,
			{},
		);
		expect(c).toBe("range-start");
	});

	it("range-end tem precedência sobre weekend", () => {
		// 02/05 é sábado E fim do range
		const c = classifyDay(
			"2026-05-02",
			"2026-04-28",
			"2026-05-02",
			holidays,
			{},
		);
		expect(c).toBe("range-end");
	});

	it("feriado dentro do range classifica como range-holiday", () => {
		// 21/05 é feriado e está dentro do range 15-25
		const c = classifyDay(
			"2026-05-21",
			"2026-05-15",
			"2026-05-25",
			holidays,
			{},
		);
		expect(c).toBe("range-holiday");
	});

	it("feriado no início do range mantém range-start", () => {
		const c = classifyDay(
			"2026-05-01",
			"2026-05-01",
			"2026-05-10",
			holidays,
			{},
		);
		expect(c).toBe("range-start");
	});

	it("feriado no fim do range mantém range-end", () => {
		const c = classifyDay(
			"2026-05-21",
			"2026-05-15",
			"2026-05-21",
			holidays,
			{},
		);
		expect(c).toBe("range-end");
	});
});

describe("getCalendarMonthOffset", () => {
	it("avança um mês", () => {
		const r = getCalendarMonthOffset(2026, 4, 1); // maio → junho
		expect(r.year).toBe(2026);
		expect(r.month).toBe(5);
	});

	it("volta um mês", () => {
		const r = getCalendarMonthOffset(2026, 4, -1); // maio → abril
		expect(r.year).toBe(2026);
		expect(r.month).toBe(3);
	});

	it("avança de dezembro para janeiro", () => {
		const r = getCalendarMonthOffset(2026, 11, 1); // dez → jan
		expect(r.year).toBe(2027);
		expect(r.month).toBe(0);
	});

	it("volta de janeiro para dezembro", () => {
		const r = getCalendarMonthOffset(2026, 0, -1); // jan → dez
		expect(r.year).toBe(2025);
		expect(r.month).toBe(11);
	});
});
