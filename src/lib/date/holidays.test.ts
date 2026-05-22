import { describe, expect, it } from "vitest";
import {
	addBusinessDays,
	calculateBusinessDays,
	getAllHolidaysForYear,
	getMovableHolidays,
} from "./holidays";

/* ============================================================
   calculateBusinessDays
   ============================================================ */

describe("calculateBusinessDays - range básico", () => {
	it("retorna dias úteis de terça a sexta pulando Corpus Christi no meio (02/06/2026 a 06/06/2026)", () => {
		// 02=ter(útil), 03=qua(útil), 04=qui(Corpus Christi = feriado), 05=sex(útil), 06=sáb(fds)
		const r = calculateBusinessDays("2026-06-02", "2026-06-06", {});
		expect(r.dateRangeValid).toBe(true);
		expect(r.totalDays).toBe(5);
		expect(r.businessDays).toBe(3); // 02, 03, 05
		expect(r.weekendDays).toBe(1); // 06 sáb
		expect(r.holidayDays).toBe(1); // 04 Corpus Christi
	});

	it("retorna 0 úteis em um fim de semana (30/05/2026 a 31/05/2026)", () => {
		const r = calculateBusinessDays("2026-05-30", "2026-05-31", {});
		expect(r.businessDays).toBe(0);
		expect(r.weekendDays).toBe(2);
		expect(r.holidayDays).toBe(0);
	});
});

describe("calculateBusinessDays - feriados", () => {
	it("desconta feriado nacional fixo (01/05/2026 Dia do Trabalho)", () => {
		// 01=sex(feriado), 02=sáb(fds), 03=dom(fds), 04=seg(útil), 05=ter(útil)
		const r = calculateBusinessDays("2026-05-01", "2026-05-05", {});
		expect(r.dateRangeValid).toBe(true);
		expect(r.businessDays).toBe(2); // 04, 05
		expect(r.holidayDays).toBe(1); // 01
		expect(r.weekendDays).toBe(2); // 02, 03
	});

	it("desconta feriado móvel (Carnaval 2026 = 17/02)", () => {
		const r = calculateBusinessDays("2026-02-16", "2026-02-20", {});
		expect(r.dateRangeValid).toBe(true);
		// 16=seg(útil), 17=ter(carnaval), 18=qua(útil), 19=qui(útil), 20=sex(útil)
		expect(r.businessDays).toBe(4);
		expect(r.holidayDays).toBe(1);
	});

	it("inclui feriados facultativos quando includeOptional=true", () => {
		// 28/10/2026 = Dia do Servidor Público (facultativo)
		const rOff = calculateBusinessDays("2026-10-26", "2026-10-30", {
			includeOptional: false,
		});
		const rOn = calculateBusinessDays("2026-10-26", "2026-10-30", {
			includeOptional: true,
		});
		// 26 seg, 27 ter, 28 qua(Servidor), 29 qui, 30 sex
		// Sem facultativo: 5 úteis. Com facultativo: 4 úteis
		expect(rOff.businessDays).toBe(5);
		expect(rOn.businessDays).toBe(4);
		expect(rOn.holidays.some((h) => h.name === "Dia do Servidor Público")).toBe(
			true,
		);
	});

	it("desconsidera facultativos por padrão", () => {
		const r = calculateBusinessDays("2026-10-26", "2026-10-30", {});
		expect(r.holidayDays).toBe(0);
		expect(r.businessDays).toBe(5);
	});
});

describe("calculateBusinessDays - considerSaturdays", () => {
	it("considera sábado como útil quando considerSaturdays=true", () => {
		// 30/05/2026 = sábado, 31/05 = domingo
		const r = calculateBusinessDays("2026-05-30", "2026-05-31", {
			considerSaturdays: true,
		});
		expect(r.businessDays).toBe(1); // sábado conta
		expect(r.weekendDays).toBe(1); // só domingo
	});

	it("considera sábado como fim de semana por padrão", () => {
		const r = calculateBusinessDays("2026-05-30", "2026-05-31", {});
		expect(r.businessDays).toBe(0);
		expect(r.weekendDays).toBe(2);
	});

	it("mantém domingo como fim de semana mesmo com considerSaturdays", () => {
		const r = calculateBusinessDays("2026-05-31", "2026-05-31", {
			considerSaturdays: true,
		});
		expect(r.businessDays).toBe(0);
		expect(r.weekendDays).toBe(1);
	});
});

describe("calculateBusinessDays - edge cases", () => {
	it("retorna inválido quando start > end", () => {
		const r = calculateBusinessDays("2026-06-10", "2026-06-01", {});
		expect(r.dateRangeValid).toBe(false);
		expect(r.businessDays).toBe(0);
	});

	it("funciona com datas em anos diferentes", () => {
		const r = calculateBusinessDays("2026-12-30", "2027-01-03", {});
		expect(r.dateRangeValid).toBe(true);
		// 30=qua, 31=qui, 01=sex(Ano Novo = feriado), 02=sáb, 03=dom
		expect(r.totalDays).toBe(5);
		expect(r.businessDays).toBe(2); // 30, 31
		expect(r.weekendDays).toBe(2); // 02, 03
		expect(r.holidayDays).toBe(1); // 01/01
		expect(r.holidays.some((h) => h.date === "2027-01-01")).toBe(true);
	});

	it("retorna lista de feriados no período", () => {
		const r = calculateBusinessDays("2026-01-01", "2026-01-05", {});
		expect(r.holidays).toHaveLength(1);
		expect(r.holidays[0].name).toBe("Confraternização Universal");
		expect(r.holidays[0].type).toBe("fixo");
	});
});

/* ============================================================
   addBusinessDays
   ============================================================ */

describe("addBusinessDays", () => {
	it("adiciona 5 dias úteis a partir de terça (pula Corpus Christi)", () => {
		// 02/06/2026 = terça
		// 03=qua(1), 04=qui(Corpus = pula), 05=sex(2), 06=sáb, 07=dom,
		// 08=seg(3), 09=ter(4), 10=qua(5)
		const r = addBusinessDays("2026-06-02", 5, {});
		expect(r).not.toBeNull();
		expect(r?.date).toBe("2026-06-10");
		expect(r?.businessDaysUsed).toBe(5);
		expect(r?.totalDaysElapsed).toBe(8);
	});

	it("pula feriado e fim de semana ao adicionar", () => {
		// 30/04/2026 = quinta, +3 úteis
		// 01/05=sex(Dia do Trabalho = pula), 02=sáb, 03=dom,
		// 04=seg(1), 05=ter(2), 06=qua(3)
		const r = addBusinessDays("2026-04-30", 3, {});
		expect(r?.date).toBe("2026-05-06");
	});

	it("com considerSaturdays=true, sábado conta como útil", () => {
		// 29/05/2026 = sexta, +1 útil com sábado = 30/05 (sábado)
		const r = addBusinessDays("2026-05-29", 1, {
			considerSaturdays: true,
		});
		expect(r?.date).toBe("2026-05-30");
	});

	it("retorna null para data inválida", () => {
		expect(addBusinessDays("invalid", 5, {})).toBeNull();
	});

	it("retorna a própria data para 0 dias", () => {
		const r = addBusinessDays("2026-06-02", 0, {});
		expect(r?.date).toBe("2026-06-02");
		expect(r?.businessDaysUsed).toBe(0);
		expect(r?.totalDaysElapsed).toBe(0);
	});
});

/* ============================================================
   getMovableHolidays
   ============================================================ */

describe("getMovableHolidays", () => {
	it("retorna Carnaval, Sexta Santa e Corpus Christi para 2026", () => {
		const holidays = getMovableHolidays(2026);
		const names = holidays.map((h) => h.name);
		expect(names).toContain("Carnaval (terça-feira)");
		expect(names).toContain("Sexta-feira Santa");
		expect(names).toContain("Corpus Christi");
	});

	it("Carnaval 2026 é 17/02", () => {
		const holidays = getMovableHolidays(2026);
		const carnival = holidays.find((h) => h.name.includes("Carnaval"));
		expect(carnival?.date).toBe("2026-02-17");
	});
});

/* ============================================================
   getAllHolidaysForYear
   ============================================================ */

describe("getAllHolidaysForYear", () => {
	it("retorna feriados fixos + móveis (sem facultativos por padrão)", () => {
		const holidays = getAllHolidaysForYear(2026, false);
		expect(holidays.length).toBeGreaterThanOrEqual(12); // 9 fixos + 3 móveis
		expect(holidays.some((h) => h.type === "fixo")).toBe(true);
		expect(holidays.some((h) => h.type === "movel")).toBe(true);
		expect(holidays.some((h) => h.type === "facultativo")).toBe(false);
	});

	it("inclui facultativos quando includeOptional=true", () => {
		const holidays = getAllHolidaysForYear(2026, true);
		expect(holidays.some((h) => h.type === "facultativo")).toBe(true);
		expect(holidays.some((h) => h.name === "Dia do Servidor Público")).toBe(
			true,
		);
	});

	it("retorna lista ordenada por data", () => {
		const holidays = getAllHolidaysForYear(2026, false);
		for (let i = 1; i < holidays.length; i++) {
			expect(holidays[i].date >= holidays[i - 1].date).toBe(true);
		}
	});
});
