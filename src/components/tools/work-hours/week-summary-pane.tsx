"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import type { WorkDayEntry } from "@/lib/work-hours";
import { calculateWeekResultV2, getWeekDates } from "@/lib/work-hours";
import { cn } from "@/lib/utils";
import { WeekDesktopRow, WeekMobileCard } from "./week-row";

type WeekSummaryPaneProps = {
	entries: Record<string, WorkDayEntry>;
	dailyTargetMinutes: number;
	weeklyTargetMinutes: number;
	weekOffset: number;
	selectedDate: string;
	onPrevWeek: () => void;
	onNextWeek: () => void;
	onThisWeek: () => void;
	onSelectDay: (date: string) => void;
	onGoToToday: () => void;
};

export function WeekSummaryPane({
	entries,
	dailyTargetMinutes,
	weeklyTargetMinutes,
	weekOffset,
	selectedDate,
	onPrevWeek,
	onNextWeek,
	onThisWeek,
	onSelectDay,
}: WeekSummaryPaneProps) {
	const weekDates = useMemo(() => getWeekDates(weekOffset), [weekOffset]);

	const result = useMemo(
		() =>
			calculateWeekResultV2(
				entries,
				weekDates,
				dailyTargetMinutes,
				weeklyTargetMinutes,
			),
		[entries, weekDates, dailyTargetMinutes, weeklyTargetMinutes],
	);

	const isCurrentWeek = weekOffset === 0;

	return (
		<div className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
			{/* Header */}
			<div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/30 px-4 py-2.5 sm:px-[18px]">
				<div className="flex items-center gap-1">
					<Button
						variant="ghost"
						size="icon-sm"
						onClick={onPrevWeek}
						aria-label="Semana anterior"
					>
						<ChevronLeft className="size-4" />
					</Button>
					<Button
						variant={isCurrentWeek ? "default" : "outline"}
						size="xs"
						onClick={onThisWeek}
						disabled={isCurrentWeek}
					>
						Esta semana
					</Button>
					<Button
						variant="ghost"
						size="icon-sm"
						onClick={onNextWeek}
						aria-label="Próxima semana"
					>
						<ChevronRight className="size-4" />
					</Button>
				</div>

				<span className="text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
					{result.weekLabel}
				</span>

				<div className="hidden sm:block sm:flex-1" />

				{result.daysWorked > 0 && (
					<span
						className={cn(
							"inline-flex h-5 items-center rounded-full px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.02em]",
							result.bankTotalMinutes > 0 && "bg-success/10 text-success",
							result.bankTotalMinutes < 0 &&
								"bg-destructive/10 text-destructive",
							result.bankTotalMinutes === 0 && "bg-muted text-muted-foreground",
						)}
					>
						Banco: {result.bankTotalFormatted}
					</span>
				)}
			</div>

			{/* Desktop table header — hidden on mobile */}
			<div className="hidden border-b border-border px-[18px] py-2 text-[10.5px] font-semibold uppercase tracking-[0.04em] text-muted-foreground sm:grid sm:grid-cols-[80px_1fr_1fr_1fr_1fr_110px_90px]">
				<span>Dia</span>
				<span>Entrada</span>
				<span>Almoço</span>
				<span>Volta</span>
				<span>Saída</span>
				<span className="text-right">Total</span>
				<span className="text-right">Banco</span>
			</div>

			{/* Rows */}
			<div className="flex-1 overflow-auto">
				{/* Desktop rows */}
				<div className="hidden sm:block">
					{result.days.map((day, i) => (
						<WeekDesktopRow
							key={day.id}
							result={day}
							isLast={i === result.days.length - 1}
							isSelected={day.date === selectedDate}
							onSelect={onSelectDay}
						/>
					))}
				</div>

				{/* Mobile cards */}
				<div className="flex flex-col gap-2 p-3 sm:hidden">
					{result.days.map((day, i) => (
						<WeekMobileCard
							key={day.id}
							result={day}
							isLast={i === result.days.length - 1}
							isSelected={day.date === selectedDate}
							onSelect={onSelectDay}
						/>
					))}
				</div>
			</div>

			{/* Footer */}
			{result.daysWorked > 0 && (
				<div className="hidden border-t border-border bg-muted/30 px-[18px] py-3.5 sm:grid sm:grid-cols-[80px_1fr_1fr_1fr_1fr_110px_90px] sm:items-center">
					<span className="text-[11px] font-semibold text-muted-foreground">
						Total
					</span>
					<span className="col-span-4 text-[11px] text-muted-foreground">
						{result.daysWorked}{" "}
						{result.daysWorked === 1 ? "dia trabalhado" : "dias trabalhados"}
						{result.holidaysCount > 0 &&
							` · ${result.holidaysCount} ${result.holidaysCount === 1 ? "feriado" : "feriados"}`}
					</span>
					<span className="text-right font-mono text-sm font-bold tabular-nums tracking-tighter text-foreground">
						{result.weeklyTotalFormatted}
					</span>
					<div className="flex justify-end">
						<span
							className={cn(
								"inline-flex h-5 items-center rounded-full px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.02em]",
								result.bankTotalMinutes > 0 && "bg-success/10 text-success",
								result.bankTotalMinutes < 0 &&
									"bg-destructive/10 text-destructive",
								result.bankTotalMinutes === 0 &&
									"bg-muted text-muted-foreground",
							)}
						>
							{result.bankTotalFormatted}
						</span>
					</div>
				</div>
			)}

			{/* Mobile footer */}
			{result.daysWorked > 0 && (
				<div className="flex flex-col gap-2 border-t border-border bg-muted/30 p-3 sm:hidden">
					<div className="flex items-center justify-between">
						<span className="text-[10.5px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
							Total da semana
						</span>
						<span className="font-mono text-base font-bold tabular-nums tracking-tighter text-foreground">
							{result.weeklyTotalFormatted}
						</span>
					</div>
					<div className="flex items-center justify-between">
						<span className="text-xs text-muted-foreground">
							{result.daysWorked}{" "}
							{result.daysWorked === 1 ? "dia trabalhado" : "dias trabalhados"}
							{result.holidaysCount > 0 &&
								` · ${result.holidaysCount} ${result.holidaysCount === 1 ? "feriado" : "feriados"}`}
						</span>
						<span
							className={cn(
								"inline-flex h-5 items-center rounded-full px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.02em]",
								result.bankTotalMinutes > 0 && "bg-success/10 text-success",
								result.bankTotalMinutes < 0 &&
									"bg-destructive/10 text-destructive",
								result.bankTotalMinutes === 0 &&
									"bg-muted text-muted-foreground",
							)}
						>
							{result.bankTotalFormatted}
						</span>
					</div>
				</div>
			)}
		</div>
	);
}
