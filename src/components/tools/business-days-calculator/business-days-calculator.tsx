"use client";

import { AlertTriangle, CalendarIcon, Trash } from "lucide-react";
import React, { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { SectionLabel } from "@/components/shared/layout-b/section-label";
import { LayoutF } from "@/components/shared/layout-f";
import { OptionSwitch } from "@/components/shared/option-switch";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DateInput } from "@/components/ui/date-input";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	addBusinessDays,
	calculateBusinessDays,
	formatFullDate,
	getAllHolidaysForYear,
	type HolidayInfo,
} from "@/lib/date/holidays";
import { getCalendarMonthOffset, MiniCalendar } from "./mini-calendar";

type TabMode = "range" | "add";

const CURRENT_YEAR = new Date().getFullYear();
const YEAR_PRESETS = [
	CURRENT_YEAR - 1,
	CURRENT_YEAR,
	CURRENT_YEAR + 1,
	CURRENT_YEAR + 2,
	CURRENT_YEAR + 3,
	CURRENT_YEAR + 4,
];

type RangeResult = {
	totalDays: number;
	businessDays: number;
	weekendDays: number;
	holidayDays: number;
	holidays: HolidayInfo[];
};

type AddResult = {
	targetDate: string;
	businessDaysUsed: number;
	totalDaysElapsed: number;
};

export function BusinessDaysCalculator() {
	const [mode, setMode] = useState<TabMode>("range");
	const [startDate, setStartDate] = useState("");
	const [endDate, setEndDate] = useState("");
	const [daysToAdd, setDaysToAdd] = useState("");
	const [includeOptional, setIncludeOptional] = useState(false);
	const [considerSaturdays, setConsiderSaturdays] = useState(false);
	const [rangeResult, setRangeResult] = useState<RangeResult | null>(null);
	const [addResult, setAddResult] = useState<AddResult | null>(null);
	const [error, setError] = useState<string | null>(null);

	// Calendar navigation state
	const [calendarMonth, setCalendarMonth] = useState(() => {
		const now = new Date();
		return { year: now.getFullYear(), month: now.getMonth() };
	});

	// Build holiday set for calendar
	const holidayDates = useMemo(() => {
		const years = new Set<number>();
		years.add(calendarMonth.year);
		if (startDate) years.add(Number(startDate.split("-")[0]));
		if (endDate) years.add(Number(endDate.split("-")[0]));
		if (addResult) years.add(Number(addResult.targetDate.split("-")[0]));

		const set = new Set<string>();
		for (const year of years) {
			const holidays = getAllHolidaysForYear(year, includeOptional);
			for (const h of holidays) {
				set.add(h.date);
			}
		}
		return set;
	}, [calendarMonth.year, startDate, endDate, addResult, includeOptional]);

	// Determine calendar start/end dates
	const calendarStartDate = startDate || undefined;
	const calendarEndDate = useMemo(() => {
		if (mode === "range") return endDate || undefined;
		if (addResult) return addResult.targetDate;
		return undefined;
	}, [mode, endDate, addResult]);

	function applyYearPreset(year: number) {
		setStartDate(`${year}-01-01`);
		setEndDate(`${year}-12-31`);
		setRangeResult(null);
		setAddResult(null);
		setError(null);
		setCalendarMonth({ year, month: 0 });
	}

	function handleCalculateRange() {
		setError(null);
		setRangeResult(null);
		if (!startDate || !endDate) {
			setError("Selecione a data inicial e a data final.");
			return;
		}
		const calc = calculateBusinessDays(startDate, endDate, {
			includeOptional,
			considerSaturdays,
		});
		if (!calc.dateRangeValid) {
			setError("A data final deve ser igual ou posterior à data inicial.");
			return;
		}
		setRangeResult({
			totalDays: calc.totalDays,
			businessDays: calc.businessDays,
			weekendDays: calc.weekendDays,
			holidayDays: calc.holidayDays,
			holidays: calc.holidays,
		});
	}

	function handleAddDays() {
		setError(null);
		setAddResult(null);
		if (!startDate || !daysToAdd.trim()) {
			setError("Selecione a data inicial e informe o número de dias úteis.");
			return;
		}
		const num = Number(daysToAdd.replace(",", "."));
		if (Number.isNaN(num) || num < 0 || !Number.isInteger(num)) {
			setError("Informe um número inteiro válido de dias úteis.");
			return;
		}
		const calc = addBusinessDays(startDate, num, {
			includeOptional,
			considerSaturdays,
		});
		if (!calc) {
			setError("Não foi possível calcular. Verifique as datas.");
			return;
		}
		setAddResult({
			targetDate: calc.date,
			businessDaysUsed: calc.businessDaysUsed,
			totalDaysElapsed: calc.totalDaysElapsed,
		});
		// Adjust calendar to show result month
		const [y, m] = calc.date.split("-").map(Number);
		setCalendarMonth({ year: y, month: m - 1 });
	}

	function handleClear() {
		setStartDate("");
		setEndDate("");
		setDaysToAdd("");
		setRangeResult(null);
		setAddResult(null);
		setError(null);
	}

	function handlePrevMonth() {
		setCalendarMonth((prev) =>
			getCalendarMonthOffset(prev.year, prev.month, -1),
		);
	}

	function handleNextMonth() {
		setCalendarMonth((prev) =>
			getCalendarMonthOffset(prev.year, prev.month, 1),
		);
	}

	const hasResult = !!(rangeResult || addResult);
	const canCalculate =
		mode === "range" ? !!(startDate && endDate) : !!(startDate && daysToAdd);

	return (
		<LayoutF
			left={
				<div className="flex flex-col h-full">
					<div className="divide-y divide-border flex-1">
						<div className="p-5">
							<SectionLabel>Modo</SectionLabel>
							<OptionSwitch
								options={[
									{ label: "Intervalo de dias", value: "range" },
									{ label: "Somar dias", value: "add" },
								]}
								value={mode}
								onChange={(v) => {
									setMode(v as TabMode);
									setRangeResult(null);
									setAddResult(null);
									setError(null);
								}}
							/>
						</div>
						<div className="p-5">
							<SectionLabel>Datas</SectionLabel>
							<div className="space-y-3.5">
								<div>
									<Label htmlFor="bd-start" className="mb-1.5 block text-xs">
										De
									</Label>
									<DateInput
										id="bd-start"
										value={startDate}
										onChange={(val) => {
											setStartDate(val);
											if (val) {
												const [y, m] = val.split("-").map(Number);
												setCalendarMonth({ year: y, month: m - 1 });
											}
										}}
									/>
								</div>
								{mode === "range" ? (
									<div>
										<Label htmlFor="bd-end" className="mb-1.5 block text-xs">
											Até
										</Label>
										<DateInput
											id="bd-end"
											value={endDate}
											onChange={setEndDate}
										/>
									</div>
								) : (
									<div>
										<Label htmlFor="bd-days" className="mb-1.5 block text-xs">
											Dias úteis a adicionar
										</Label>
										<Input
											id="bd-days"
											type="text"
											inputMode="numeric"
											value={daysToAdd}
											onChange={(e) => setDaysToAdd(e.target.value)}
											placeholder="Ex: 10"
										/>
									</div>
								)}
							</div>
						</div>
						{mode === "range" && (
							<div className="p-5">
								<SectionLabel>Sugestões</SectionLabel>
								<div className="flex flex-wrap gap-1.5">
									{YEAR_PRESETS.map((year) => (
										<button
											key={year}
											type="button"
											onClick={() => applyYearPreset(year)}
											className="inline-flex items-center rounded border border-border bg-card px-2.5 py-1 font-mono text-xs font-medium text-foreground transition-colors hover:bg-accent"
										>
											{year}
										</button>
									))}
								</div>
							</div>
						)}
						<div className="p-5 space-y-4">
							<SectionLabel>Considerar</SectionLabel>

							<div className="flex items-start gap-2 opacity-60">
								<Checkbox checked disabled />
								<Label className="cursor-pointer text-xs leading-relaxed">
									Feriados nacionais (sempre incluídos)
								</Label>
							</div>

							<div className="flex items-start gap-2">
								<Checkbox
									id="bd-optional"
									checked={includeOptional}
									onCheckedChange={(checked) =>
										setIncludeOptional(checked === true)
									}
								/>
								<Label
									htmlFor="bd-optional"
									className="cursor-pointer text-xs leading-relaxed"
								>
									Incluir feriados facultativos (Dia do Servidor, Véspera de
									Natal, Véspera de Ano-Novo)
								</Label>
							</div>

							<div className="flex items-start gap-2">
								<Checkbox
									id="bd-saturday"
									checked={considerSaturdays}
									onCheckedChange={(checked) =>
										setConsiderSaturdays(checked === true)
									}
								/>
								<Label
									htmlFor="bd-saturday"
									className="cursor-pointer text-xs leading-relaxed"
								>
									Considerar sábados como dias úteis
								</Label>
							</div>

							<div className="flex items-center justify-between pt-3">
								<Button
									variant="ghost"
									size="sm"
									onClick={handleClear}
									disabled={!startDate && !endDate && !daysToAdd && !hasResult}
								>
									<Trash className="mr-1.5 h-3 w-3" />
									Limpar
								</Button>
								<Button
									onClick={
										mode === "range" ? handleCalculateRange : handleAddDays
									}
									disabled={!canCalculate}
								>
									Calcular
								</Button>
							</div>
						</div>
					</div>
				</div>
			}
			center={
				<div className="flex flex-col h-full relative overflow-hidden">
					{/* Radial gradient background when there's a result */}
					{(hasResult || error) && (
						<div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,var(--color-primary)_0%,transparent_60%)] opacity-[0.08] pointer-events-none" />
					)}

					<div className="relative flex flex-col flex-1 justify-center items-center gap-4 p-6 text-center">
						{error ? (
							<div className="w-full max-w-sm">
								<div className="rounded-md border border-destructive/30 bg-destructive/5 p-4">
									<div className="flex items-start gap-2">
										<AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
										<p className="text-sm text-destructive">{error}</p>
									</div>
								</div>
							</div>
						) : rangeResult ? (
							<>
								<div className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
									Dias úteis no período
								</div>
								<div className="text-7xl lg:text-[112px] font-bold tracking-tighter text-primary leading-none tabular-nums">
									{rangeResult.businessDays.toLocaleString("pt-BR")}
								</div>
								<div className="text-sm text-muted-foreground">
									{formatPeriodLabel(startDate, endDate)}
								</div>
								<div className="flex flex-wrap gap-2 justify-center mt-2">
									<ResultChip>
										{rangeResult.totalDays.toLocaleString("pt-BR")} dias
										corridos
									</ResultChip>
									{countSaturdays(startDate, endDate) > 0 && (
										<ResultChip>
											{countSaturdays(startDate, endDate).toLocaleString(
												"pt-BR",
											)}{" "}
											sábados
										</ResultChip>
									)}
									{countSundays(startDate, endDate) > 0 && (
										<ResultChip>
											{countSundays(startDate, endDate).toLocaleString("pt-BR")}{" "}
											domingos
										</ResultChip>
									)}
									{rangeResult.holidayDays > 0 && (
										<ResultChip tone="danger">
											{rangeResult.holidayDays.toLocaleString("pt-BR")} feriados
										</ResultChip>
									)}
								</div>
							</>
						) : addResult ? (
							<>
								<div className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
									Data resultante
								</div>
								<div className="text-4xl lg:text-6xl font-bold tracking-tighter text-primary leading-none">
									{formatFullDate(new Date(addResult.targetDate + "T12:00:00"))}
								</div>
								<div className="text-sm text-muted-foreground">
									{addResult.businessDaysUsed.toLocaleString("pt-BR")} dias
									úteis adicionados
								</div>
								<div className="flex flex-wrap gap-2 justify-center mt-2">
									<ResultChip>
										{addResult.totalDaysElapsed.toLocaleString("pt-BR")} dias
										corridos
									</ResultChip>
								</div>
							</>
						) : (
							<div className="flex flex-col items-center justify-center gap-3 text-center">
								<CalendarIcon className="h-8 w-8 text-muted-foreground/40" />
								<p className="text-sm text-muted-foreground">
									Preencha os dados e clique em Calcular
								</p>
							</div>
						)}
					</div>
				</div>
			}
			right={
				<div className="flex flex-col h-full">
					<div className="flex-1 p-5">
						<SectionLabel>Pré-visualização</SectionLabel>
						<MiniCalendar
							year={calendarMonth.year}
							month={calendarMonth.month}
							startDate={calendarStartDate}
							endDate={calendarEndDate}
							holidayDates={holidayDates}
							considerSaturdays={considerSaturdays}
							onPrevMonth={handlePrevMonth}
							onNextMonth={handleNextMonth}
						/>

						<div className="mt-4 space-y-2">
							<div className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-2">
								Legenda
							</div>
							<div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
								<div className="flex items-center gap-1.5">
									<span className="h-3 w-3 rounded-sm bg-primary" />
									<span>Início / Fim</span>
								</div>
								<div className="flex items-center gap-1.5">
									<span className="h-3 w-3 rounded-sm bg-primary/15 border border-primary/30" />
									<span>Dia útil contado</span>
								</div>
								<div className="flex items-center gap-1.5">
									<span className="h-3 w-3 rounded-sm bg-muted/50" />
									<span>Fim de semana</span>
								</div>
								<div className="flex items-center gap-1.5">
									<span className="relative h-3 w-3 rounded-sm border border-border">
										<span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-destructive" />
									</span>
									<span>Feriado</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			}
		/>
	);
}

/* ============================================================
   ResultChip — pill shape without border (prototype style)
   ============================================================ */

type ResultChipTone = "neutral" | "danger";

function ResultChip({
	children,
	tone = "neutral",
}: {
	children: React.ReactNode;
	tone?: ResultChipTone;
}) {
	return (
		<span
			className={cn(
				"inline-flex h-5 items-center rounded-full px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.02em]",
				tone === "neutral" && "bg-primary/10 text-primary",
				tone === "danger" && "bg-destructive/10 text-destructive",
			)}
		>
			{children}
		</span>
	);
}

/* ============================================================
   Helpers
   ============================================================ */

function formatPeriodLabel(start: string, end: string): string {
	const s = new Date(start + "T12:00:00");
	const e = new Date(end + "T12:00:00");
	return `${s.toLocaleDateString("pt-BR", { day: "numeric", month: "short" })} a ${e.toLocaleDateString("pt-BR", { day: "numeric", month: "short", year: "numeric" })}`;
}

function countSaturdays(startStr: string, endStr: string): number {
	const start = new Date(startStr + "T12:00:00");
	const end = new Date(endStr + "T12:00:00");
	let count = 0;
	const current = new Date(start);
	while (current <= end) {
		if (current.getDay() === 6) count++;
		current.setDate(current.getDate() + 1);
	}
	return count;
}

function countSundays(startStr: string, endStr: string): number {
	const start = new Date(startStr + "T12:00:00");
	const end = new Date(endStr + "T12:00:00");
	let count = 0;
	const current = new Date(start);
	while (current <= end) {
		if (current.getDay() === 0) count++;
		current.setDate(current.getDate() + 1);
	}
	return count;
}
