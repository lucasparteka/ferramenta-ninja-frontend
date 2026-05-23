"use client";

import { cn } from "@/lib/utils";
import type { WorkDayResult } from "@/lib/work-hours";
import { isToday } from "@/lib/work-hours";

type WeekRowProps = {
	result: WorkDayResult;
	isLast: boolean;
	isSelected: boolean;
	onSelect: (date: string) => void;
};

function rowClickable(
	status: WorkDayResult["status"],
): status is "worked" | "empty" {
	return status === "worked" || status === "empty";
}

export function WeekDesktopRow({
	result,
	isLast,
	isSelected,
	onSelect,
}: WeekRowProps) {
	const today = isToday(result.date);
	const clickable = rowClickable(result.status);

	const handleClick = () => {
		if (clickable) onSelect(result.date);
	};

	const baseClasses = cn(
		"grid grid-cols-[80px_1fr_1fr_1fr_1fr_110px_90px] items-center px-[18px] py-3 transition-colors",
		!isLast && "border-b border-border",
		clickable && "cursor-pointer hover:bg-muted/20",
		isSelected && "bg-primary/10 ring-2 ring-inset ring-primary/30",
		!isSelected && today && !clickable && "bg-primary/5",
	);

	if (result.status === "holiday") {
		return (
			<div className={cn(baseClasses, "opacity-60")}>
				<div className="flex flex-col">
					<span className="text-xs font-semibold text-foreground">
						{result.dayLabel}
					</span>
					<span className="text-[11px] text-muted-foreground">
						{result.dateLabel}
					</span>
				</div>
				<div className="col-span-5 text-xs font-medium text-destructive">
					{result.formatted}
					{result.in1 && (
						<span className="ml-1 text-muted-foreground">· {result.in1}</span>
					)}
				</div>
				<div />
			</div>
		);
	}

	if (result.status === "empty") {
		return (
			<div
				className={baseClasses}
				onClick={handleClick}
				role="button"
				tabIndex={clickable ? 0 : -1}
				onKeyDown={(e) => {
					if (e.key === "Enter" || e.key === " ") handleClick();
				}}
			>
				<div className="flex flex-col">
					<span className="text-xs font-semibold text-foreground">
						{result.dayLabel}
					</span>
					<span className="text-[11px] text-muted-foreground">
						{result.dateLabel}
					</span>
				</div>
				<div className="col-span-6 text-center font-mono text-sm text-muted-foreground">
					{result.formatted}
				</div>
			</div>
		);
	}

	return (
		<div
			className={baseClasses}
			onClick={handleClick}
			role="button"
			tabIndex={0}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") handleClick();
			}}
		>
			<div className="flex flex-col">
				<div className="flex items-center gap-1.5">
					<span className="text-xs font-semibold text-foreground">
						{result.dayLabel}
					</span>
					{today && <span className="size-1.5 rounded-full bg-primary" />}
				</div>
				<span className="text-[11px] text-muted-foreground">
					{result.dateLabel}
				</span>
			</div>
			<span className="font-mono text-xs font-medium text-foreground sm:text-sm">
				{result.in1 || "\u2014"}
			</span>
			<span className="font-mono text-xs text-muted-foreground sm:text-sm">
				{result.out1 || "\u2014"}
			</span>
			<span className="font-mono text-xs text-muted-foreground sm:text-sm">
				{result.in2 || "\u2014"}
			</span>
			<span className="font-mono text-xs font-medium text-foreground sm:text-sm">
				{result.out2 || "\u2014"}
			</span>
			<span className="text-right font-mono text-sm font-bold tabular-nums tracking-tighter text-foreground">
				{result.formatted}
			</span>
			<div className="flex justify-end">
				{result.bankFormatted && (
					<span
						className={cn(
							"inline-flex h-5 items-center rounded-full px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.02em]",
							result.bankMinutes > 0 && "bg-success/10 text-success",
							result.bankMinutes < 0 && "bg-destructive/10 text-destructive",
							result.bankMinutes === 0 && "bg-muted text-muted-foreground",
						)}
					>
						{result.bankFormatted}
					</span>
				)}
			</div>
		</div>
	);
}

export function WeekMobileCard({
	result,
	isLast,
	isSelected,
	onSelect,
}: WeekRowProps) {
	const today = isToday(result.date);
	const clickable = rowClickable(result.status);

	const handleClick = () => {
		if (clickable) onSelect(result.date);
	};

	const baseClasses = cn(
		"flex flex-col gap-2 rounded-lg border bg-card p-3 transition-colors",
		!isLast && "mb-1",
		clickable && "cursor-pointer active:bg-muted/30",
		isSelected && "border-primary/50 bg-primary/[0.08] ring-2 ring-primary/30",
		!isSelected && "border-border",
		!isSelected && today && !clickable && "border-primary/30 bg-primary/[0.03]",
	);

	if (result.status === "holiday") {
		return (
			<div className={cn(baseClasses, "opacity-60")}>
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-2">
						<span className="text-xs font-semibold text-foreground">
							{result.dayLabel}
						</span>
						<span className="text-[11px] text-muted-foreground">
							{result.dateLabel}
						</span>
					</div>
				</div>
				<span className="text-xs font-medium text-destructive">
					{result.formatted}
				</span>
			</div>
		);
	}

	if (result.status === "empty") {
		return (
			<div
				className={baseClasses}
				onClick={handleClick}
				role="button"
				tabIndex={clickable ? 0 : -1}
				onKeyDown={(e) => {
					if (e.key === "Enter" || e.key === " ") handleClick();
				}}
			>
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-2">
						<span className="text-xs font-semibold text-foreground">
							{result.dayLabel}
						</span>
						<span className="text-[11px] text-muted-foreground">
							{result.dateLabel}
						</span>
					</div>
				</div>
				<span className="text-center font-mono text-sm text-muted-foreground">
					{result.formatted}
				</span>
			</div>
		);
	}

	return (
		<div
			className={baseClasses}
			onClick={handleClick}
			role="button"
			tabIndex={0}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") handleClick();
			}}
		>
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-2">
					<span className="text-xs font-semibold text-foreground">
						{result.dayLabel}
					</span>
					<span className="text-[11px] text-muted-foreground">
						{result.dateLabel}
					</span>
					{today && <span className="size-1.5 rounded-full bg-primary" />}
				</div>
				{result.bankFormatted && (
					<span
						className={cn(
							"inline-flex h-5 items-center rounded-full px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.02em]",
							result.bankMinutes > 0 && "bg-success/10 text-success",
							result.bankMinutes < 0 && "bg-destructive/10 text-destructive",
							result.bankMinutes === 0 && "bg-muted text-muted-foreground",
						)}
					>
						{result.bankFormatted}
					</span>
				)}
			</div>

			<div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
				<span className="text-muted-foreground">Entrada</span>
				<span className="text-right font-mono font-medium text-foreground">
					{result.in1 || "\u2014"}
				</span>
				<span className="text-muted-foreground">Saída almoço</span>
				<span className="text-right font-mono text-muted-foreground">
					{result.out1 || "\u2014"}
				</span>
				<span className="text-muted-foreground">Volta almoço</span>
				<span className="text-right font-mono text-muted-foreground">
					{result.in2 || "\u2014"}
				</span>
				<span className="text-muted-foreground">Saída</span>
				<span className="text-right font-mono font-medium text-foreground">
					{result.out2 || "\u2014"}
				</span>
			</div>

			<div className="flex items-center justify-between border-t border-dashed border-border pt-2">
				<span className="text-[10.5px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
					Total
				</span>
				<span className="font-mono text-base font-bold tabular-nums tracking-tighter text-foreground">
					{result.formatted}
				</span>
			</div>
		</div>
	);
}
