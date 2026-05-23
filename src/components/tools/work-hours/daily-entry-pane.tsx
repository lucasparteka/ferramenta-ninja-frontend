"use client";

import { CalendarDays, Check, Save, Trash2 } from "lucide-react";
import { useCallback, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { WorkDayEntry } from "@/lib/work-hours";
import {
	calculateDayResultV2,
	isToday,
	parseDateInput,
} from "@/lib/work-hours";
import { cn } from "@/lib/utils";
import { TimeInput, type TimeInputHandle } from "./time-input";

type DailyEntryPaneProps = {
	entry: WorkDayEntry;
	dailyTargetMinutes: number;
	onUpdate: (
		date: string,
		field: keyof WorkDayEntry,
		value: string | number,
	) => void;
	onClear: (date: string) => void;
};

function formatDateHeader(dateStr: string): string {
	const date = parseDateInput(dateStr);
	if (!date) return "";
	const days = [
		"domingo",
		"segunda",
		"terça",
		"quarta",
		"quinta",
		"sexta",
		"sábado",
	];
	const months = [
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
	const dayName = days[date.getDay()];
	const dayNum = date.getDate();
	const month = months[date.getMonth()];
	const year = date.getFullYear();
	return `${dayName}, ${dayNum} ${month} ${year}`;
}

export function DailyEntryPane({
	entry,
	dailyTargetMinutes,
	onUpdate,
	onClear,
}: DailyEntryPaneProps) {
	const result = useMemo(
		() => calculateDayResultV2(entry, dailyTargetMinutes),
		[entry, dailyTargetMinutes],
	);

	const today = isToday(entry.date);
	const hasAnyTime = entry.in1 || entry.out1 || entry.in2 || entry.out2;
	const showResult = hasAnyTime && result.totalMinutes > 0;

	const [saved, setSaved] = useState(false);

	const in1Ref = useRef<TimeInputHandle>(null);
	const out1Ref = useRef<TimeInputHandle>(null);
	const in2Ref = useRef<TimeInputHandle>(null);
	const out2Ref = useRef<TimeInputHandle>(null);

	// Build chain: after each TimeInput completes, focus the next
	const focusOut1 = useCallback(() => {
		out1Ref.current?.focus();
	}, []);
	const focusIn2 = useCallback(() => {
		in2Ref.current?.focus();
	}, []);
	const focusOut2 = useCallback(() => {
		out2Ref.current?.focus();
	}, []);

	const handleSave = useCallback(() => {
		setSaved(true);
		setTimeout(() => setSaved(false), 2000);
	}, []);

	if (entry.isHoliday) {
		return (
			<div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:p-5">
				<div className="flex items-center gap-2">
					<CalendarDays className="size-4 text-muted-foreground" />
					<span className="text-sm font-semibold text-foreground">
						{formatDateHeader(entry.date)}
					</span>
				</div>
				<div className="rounded-md bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">
					{entry.holidayName || "Feriado"} — sem registro de horas
				</div>
			</div>
		);
	}

	return (
		<div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:p-5">
			{/* Header: date + actions */}
			<div className="flex flex-wrap items-center gap-2">
				<CalendarDays className="size-4 shrink-0 text-muted-foreground" />
				<span className="text-sm font-semibold text-foreground">
					{formatDateHeader(entry.date)}
				</span>
				{today && hasAnyTime && (
					<span className="inline-flex h-5 items-center rounded-full bg-primary/10 px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.02em] text-primary">
						Em andamento
					</span>
				)}
				{!today && hasAnyTime && (
					<span className="inline-flex h-5 items-center rounded-full bg-muted px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.02em] text-muted-foreground">
						Registrado
					</span>
				)}
				<div className="hidden sm:block sm:flex-1" />
				<Button
					variant="ghost"
					size="sm"
					onClick={() => onClear(entry.date)}
					disabled={!hasAnyTime}
					className="self-start sm:self-auto"
				>
					<Trash2 className="mr-1 size-3" />
					Limpar
				</Button>
			</div>

			{/* Body: horizontal grid matching prototype V1 */}
			<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-3">
				{/* Time inputs — same row on desktop */}
				<div className="flex flex-wrap gap-3 sm:flex-1">
					<TimeInput
						label="Entrada"
						value={entry.in1}
						onChange={(v) => onUpdate(entry.date, "in1", v)}
						onComplete={focusOut1}
						ref={in1Ref}
					/>
					<TimeInput
						label="Saída almoço"
						value={entry.out1}
						onChange={(v) => onUpdate(entry.date, "out1", v)}
						onComplete={focusIn2}
						ref={out1Ref}
					/>
					<TimeInput
						label="Volta almoço"
						value={entry.in2}
						onChange={(v) => onUpdate(entry.date, "in2", v)}
						onComplete={focusOut2}
						ref={in2Ref}
					/>
					<TimeInput
						label="Saída"
						value={entry.out2}
						onChange={(v) => onUpdate(entry.date, "out2", v)}
						accent
						ref={out2Ref}
					/>
				</div>

				{/* Desktop divider */}
				<div className="hidden sm:block sm:h-[42px] sm:w-px sm:bg-border sm:self-center" />

				{/* Result + save — aligned left, same row */}
				<div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-4">
					<div className="flex flex-col gap-1">
						<span className="text-[10.5px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
							Total do dia
						</span>
						<div className="flex flex-wrap items-baseline gap-2">
							<span
								className={cn(
									"font-mono text-3xl font-bold tabular-nums tracking-tighter sm:text-4xl",
									showResult ? "text-primary" : "text-muted-foreground/40",
								)}
							>
								{showResult ? result.formatted : "\u2014"}
							</span>
							{showResult && result.bankMinutes !== 0 && (
								<span
									className={cn(
										"inline-flex h-5 items-center rounded-full px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.02em]",
										result.bankMinutes > 0
											? "bg-success/10 text-success"
											: "bg-destructive/10 text-destructive",
									)}
								>
									{result.bankFormatted}
								</span>
							)}
							{showResult && result.breakMinutes > 0 && (
								<span className="inline-flex h-5 items-center rounded-full bg-muted px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.02em] text-muted-foreground">
									Almoço: {result.breakFormatted}
								</span>
							)}
						</div>
					</div>
					<Button
						size="sm"
						className="self-start"
						onClick={handleSave}
						disabled={!showResult}
					>
						{saved ? (
							<>
								<Check className="mr-1 size-3" />
								Salvo
							</>
						) : (
							<>
								<Save className="mr-1 size-3" />
								Salvar dia
							</>
						)}
					</Button>
				</div>
			</div>
		</div>
	);
}
