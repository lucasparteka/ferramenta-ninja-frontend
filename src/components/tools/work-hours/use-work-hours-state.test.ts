// @vitest-environment jsdom

import { cleanup, renderHook, act } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useWorkHoursState } from "./use-work-hours-state";

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	localStorage.clear();
});

/* ============================================================
   updateEntry — cria entrada se não existe (Bug 1 fix)
   ============================================================ */

describe("useWorkHoursState - updateEntry cria entrada se não existe", () => {
	it("cria entrada para data que não está no state", () => {
		const { result } = renderHook(() => useWorkHoursState());

		// Saturday should not exist in the default Mon-Fri entries
		// We can test with a fake weekend date
		act(() => {
			result.current.updateEntry("2026-05-24", "in1", "09:00");
		});

		expect(result.current.state.entries["2026-05-24"]).toBeDefined();
		expect(result.current.state.entries["2026-05-24"].in1).toBe("09:00");
	});

	it("atualiza entrada existente normalmente", () => {
		const { result } = renderHook(() => useWorkHoursState());

		const dates = Object.keys(result.current.state.entries);
		expect(dates.length).toBeGreaterThan(0);

		const firstDate = dates[0];
		act(() => {
			result.current.updateEntry(firstDate, "in1", "08:30");
		});

		expect(result.current.state.entries[firstDate].in1).toBe("08:30");
	});
});

/* ============================================================
   selectedDate — seleção de dia
   ============================================================ */

describe("useWorkHoursState - selectedDate", () => {
	it("selectedDate inicial é hoje", () => {
		const { result } = renderHook(() => useWorkHoursState());

		const today = new Date();
		const y = today.getFullYear();
		const m = String(today.getMonth() + 1).padStart(2, "0");
		const d = String(today.getDate()).padStart(2, "0");
		const todayStr = `${y}-${m}-${d}`;

		expect(result.current.state.selectedDate).toBe(todayStr);
	});

	it("selectDate muda o dia selecionado", () => {
		const { result } = renderHook(() => useWorkHoursState());

		act(() => {
			result.current.selectDate("2026-05-19");
		});

		expect(result.current.state.selectedDate).toBe("2026-05-19");
	});

	it("goToToday volta para hoje", () => {
		const { result } = renderHook(() => useWorkHoursState());

		act(() => {
			result.current.selectDate("2026-05-19");
		});

		const today = new Date();
		const y = today.getFullYear();
		const m = String(today.getMonth() + 1).padStart(2, "0");
		const d = String(today.getDate()).padStart(2, "0");
		const todayStr = `${y}-${m}-${d}`;

		act(() => {
			result.current.goToToday();
		});

		expect(result.current.state.selectedDate).toBe(todayStr);
	});
});

/* ============================================================
   clearDay — limpa entrada
   ============================================================ */

describe("useWorkHoursState - clearDay", () => {
	it("limpa os horários de um dia", () => {
		const { result } = renderHook(() => useWorkHoursState());

		const dates = Object.keys(result.current.state.entries);
		const firstDate = dates[0];

		// First set some times
		act(() => {
			result.current.updateEntry(firstDate, "in1", "08:00");
			result.current.updateEntry(firstDate, "out2", "17:00");
		});

		expect(result.current.state.entries[firstDate].in1).toBe("08:00");
		expect(result.current.state.entries[firstDate].out2).toBe("17:00");

		// Then clear
		act(() => {
			result.current.clearDay(firstDate);
		});

		expect(result.current.state.entries[firstDate].in1).toBe("");
		expect(result.current.state.entries[firstDate].out2).toBe("");
	});
});

/* ============================================================
   setWeekOffset — navegação de semana
   ============================================================ */

describe("useWorkHoursState - setWeekOffset", () => {
	it("muda o offset da semana", () => {
		const { result } = renderHook(() => useWorkHoursState());

		expect(result.current.state.currentWeekOffset).toBe(0);

		act(() => {
			result.current.setWeekOffset(-1);
		});

		expect(result.current.state.currentWeekOffset).toBe(-1);
	});

	it("goToThisWeek volta para offset 0", () => {
		const { result } = renderHook(() => useWorkHoursState());

		act(() => {
			result.current.setWeekOffset(2);
		});

		expect(result.current.state.currentWeekOffset).toBe(2);

		act(() => {
			result.current.goToThisWeek();
		});

		expect(result.current.state.currentWeekOffset).toBe(0);
	});
});
