"use client";

import { Dices, Hash, RefreshCw, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { NumberInput } from "@/components/shared/number-input";
import { NumberStepper } from "@/components/shared/number-stepper";
import { PaneHeader } from "@/components/shared/pane-header";
import { SwitchRow } from "@/components/shared/switch-row";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { generateNumbers } from "@/lib/random/numbers";
import { cn } from "@/lib/utils";

type Order = "random" | "asc" | "desc";

type NumberGeneratorOptions = {
	count: number;
	min: number;
	max: number;
	columns: number;
	order: Order;
	unique: boolean;
	evenOnly: boolean;
	oddOnly: boolean;
};

const DEFAULT_OPTIONS: NumberGeneratorOptions = {
	count: 5,
	min: 1,
	max: 100,
	columns: 5,
	order: "random",
	unique: false,
	evenOnly: false,
	oddOnly: false,
};

const COLS_CLASS: Record<number, string> = {
	1: "grid-cols-1",
	2: "grid-cols-2",
	3: "grid-cols-3",
	4: "grid-cols-4",
	5: "grid-cols-5",
	6: "grid-cols-6",
	8: "grid-cols-8",
	10: "grid-cols-10",
};

const GAP_CLASS: Record<number, string> = {
	1: "gap-2",
	2: "gap-2",
	3: "gap-2",
	4: "gap-2",
	5: "gap-2",
	6: "gap-2",
	8: "gap-1",
	10: "gap-1",
};

const CELL_CLASS: Record<number, string> = {
	1: "rounded-md bg-muted px-3 py-2 text-center font-mono text-sm text-foreground",
	2: "rounded-md bg-muted px-3 py-2 text-center font-mono text-sm text-foreground",
	3: "rounded-md bg-muted px-3 py-2 text-center font-mono text-sm text-foreground",
	4: "rounded-md bg-muted px-3 py-2 text-center font-mono text-sm text-foreground",
	5: "rounded-md bg-muted px-1.5 py-1 text-center font-mono text-xs text-foreground",
	6: "rounded-md bg-muted px-1.5 py-1 text-center font-mono text-xs text-foreground",
	8: "rounded-md bg-muted px-1 py-0.5 text-center font-mono text-[11px] text-foreground",
	10: "rounded-md bg-muted px-1 py-0.5 text-center font-mono text-[11px] text-foreground",
};

const MONTHS = [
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

function formatTime(date: Date): string {
	const pad = (n: number) => String(n).padStart(2, "0");
	return `${pad(date.getDate())} ${MONTHS[date.getMonth()]} · ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function ToggleChip({
	label,
	active,
	onClick,
}: {
	label: string;
	active: boolean;
	onClick: () => void;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={cn(
				"flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition-colors",
				active
					? "border-primary/30 bg-primary/5 text-primary"
					: "border-border text-muted-foreground hover:bg-muted",
			)}
		>
			<span
				className={cn(
					"h-1.5 w-1.5 rounded-full",
					active ? "bg-primary" : "bg-muted-foreground",
				)}
			/>
			{label}
		</button>
	);
}

function RangeSection({
	label,
	hint,
	accent,
	value,
	onChange,
	max,
}: {
	label: string;
	hint: string;
	accent: boolean;
	value: number;
	onChange: (v: number) => void;
	max?: number;
}) {
	return (
		<div className="flex flex-col gap-1.5 text-center">
			<span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
				{label}
			</span>
			<NumberInput
				value={value}
				onChange={onChange}
				min={0}
				max={max}
				className={cn(
					"h-auto rounded-none border-none bg-transparent px-0 py-0 shadow-none",
					"focus-visible:border-none focus-visible:ring-0 focus-visible:ring-offset-0",
					"text-[40px] md:text-[56px] leading-none tabular-nums text-center font-bold tracking-tight",
					accent ? "text-primary" : "text-foreground",
				)}
			/>
			<span className="text-[11px] text-muted-foreground">{hint}</span>
		</div>
	);
}

export function NumberGenerator() {
	const [options, setOptions] =
		useState<NumberGeneratorOptions>(DEFAULT_OPTIONS);
	const [numbers, setNumbers] = useState<number[]>([]);
	const [timestamp, setTimestamp] = useState<Date | null>(null);

	function setOpt<K extends keyof NumberGeneratorOptions>(
		key: K,
		value: NumberGeneratorOptions[K],
	) {
		setOptions((prev) => ({ ...prev, [key]: value }));
		setNumbers([]);
		setTimestamp(null);
	}

	function toggleEven() {
		const next = !options.evenOnly;
		setOptions((prev) => ({
			...prev,
			evenOnly: next,
			oddOnly: next ? false : prev.oddOnly,
		}));
		setNumbers([]);
		setTimestamp(null);
	}

	function toggleOdd() {
		const next = !options.oddOnly;
		setOptions((prev) => ({
			...prev,
			oddOnly: next,
			evenOnly: next ? false : prev.evenOnly,
		}));
		setNumbers([]);
		setTimestamp(null);
	}

	function handleGenerate() {
		let result: number[];

		if (options.evenOnly || options.oddOnly) {
			const lo = Math.min(options.min, options.max);
			const hi = Math.max(options.min, options.max);
			let pool = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
			if (options.evenOnly) pool = pool.filter((n) => n % 2 === 0);
			else pool = pool.filter((n) => n % 2 !== 0);

			if (pool.length === 0) {
				setNumbers([]);
				setTimestamp(new Date());
				return;
			}

			if (options.unique) {
				const count = Math.min(Math.max(1, options.count), pool.length);
				for (let i = pool.length - 1; i > 0; i--) {
					const j = Math.floor(Math.random() * (i + 1));
					const temp = pool[i] as number;
					pool[i] = pool[j] as number;
					pool[j] = temp;
				}
				result = pool.slice(0, count);
			} else {
				const count = Math.max(1, options.count);
				result = Array.from(
					{ length: count },
					() => pool[Math.floor(Math.random() * pool.length)] as number,
				);
			}

			if (options.order === "asc") result.sort((a, b) => a - b);
			else if (options.order === "desc") result.sort((a, b) => b - a);
		} else {
			result = generateNumbers(options);
		}

		setNumbers(result);
		setTimestamp(new Date());
	}

	const rangeSize = Math.abs(options.max - options.min) + 1;
	const uniqueWarning = options.unique && options.count > rangeSize;

	const sheetOptions = (
		<div className="px-4 pb-6 space-y-4">
			<SwitchRow
				label="Sem repetidos"
				checked={options.unique}
				onChange={(v) => setOpt("unique", v)}
			/>
			<SwitchRow
				label="Ordem crescente"
				checked={options.order === "asc"}
				onChange={(v) => setOpt("order", v ? "asc" : "random")}
			/>
			<SwitchRow
				label="Apenas pares"
				checked={options.evenOnly}
				onChange={(v) => {
					setOptions((prev) => ({
						...prev,
						evenOnly: v,
						oddOnly: v ? false : prev.oddOnly,
					}));
					setNumbers([]);
					setTimestamp(null);
				}}
			/>
			<SwitchRow
				label="Apenas ímpares"
				checked={options.oddOnly}
				onChange={(v) => {
					setOptions((prev) => ({
						...prev,
						oddOnly: v,
						evenOnly: v ? false : prev.evenOnly,
					}));
					setNumbers([]);
					setTimestamp(null);
				}}
			/>
			<NumberStepper
				label="Colunas"
				value={options.columns}
				min={1}
				max={10}
				onChange={(v) => setOpt("columns", v)}
			/>
		</div>
	);

	return (
		<div className="flex flex-col gap-3.5">
			{/* [1] Toolbox — desktop only */}
			<div className="hidden md:flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-2.5">
				<span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
					Opções
				</span>
				<ToggleChip
					label="Sem repetidos"
					active={options.unique}
					onClick={() => setOpt("unique", !options.unique)}
				/>
				<ToggleChip
					label="Ordem crescente"
					active={options.order === "asc"}
					onClick={() =>
						setOpt("order", options.order === "asc" ? "random" : "asc")
					}
				/>
				<ToggleChip
					label="Apenas pares"
					active={options.evenOnly}
					onClick={toggleEven}
				/>
				<ToggleChip
					label="Apenas ímpares"
					active={options.oddOnly}
					onClick={toggleOdd}
				/>
				<div className="w-px h-4 bg-border" />
				<NumberStepper
					label="Colunas"
					value={options.columns}
					min={1}
					max={10}
					onChange={(v) => setOpt("columns", v)}
				/>
				<div className="flex-1" />
				<Button
					variant="ghost"
					size="icon-sm"
					onClick={handleGenerate}
					aria-label="Gerar de novo"
				>
					<RefreshCw className="h-3.5 w-3.5" />
				</Button>
				<Button size="sm" onClick={handleGenerate}>
					<Dices className="mr-1.5 h-3.5 w-3.5" />
					Gerar números
				</Button>
			</div>

			{/* [2] Range card */}
			<div className="rounded-lg border border-border bg-card px-6 py-5">
				{/* Mobile header */}
				<div className="flex items-center justify-between mb-5 md:hidden">
					<span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						Intervalo
					</span>
					<div className="flex items-center gap-2">
						<Sheet>
							<SheetTrigger
								render={
									<Button variant="ghost" size="icon-sm" aria-label="Opções" />
								}
							>
								<SlidersHorizontal className="h-3.5 w-3.5" />
							</SheetTrigger>
							<SheetContent side="bottom">
								<SheetHeader>
									<SheetTitle>Opções</SheetTitle>
								</SheetHeader>
								{sheetOptions}
							</SheetContent>
						</Sheet>
						<Button size="sm" onClick={handleGenerate}>
							<Dices className="mr-1.5 h-3.5 w-3.5" />
							Gerar
						</Button>
					</div>
				</div>

				<div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 md:gap-6 items-center">
					<RangeSection
						label="De"
						hint="número inicial"
						accent={false}
						value={options.min}
						onChange={(v) => setOpt("min", v)}
					/>
					<div className="h-16 md:h-20 w-px bg-border" />
					<RangeSection
						label="Até"
						hint="número final"
						accent={false}
						value={options.max}
						onChange={(v) => setOpt("max", v)}
						max={500}
					/>
					<div className="h-16 md:h-20 w-px bg-border" />
					<RangeSection
						label="Quantos"
						hint="a sortear"
						accent={true}
						value={options.count}
						onChange={(v) => setOpt("count", v)}
						max={500}
					/>
				</div>

				{uniqueWarning && (
					<p className="mt-4 rounded-md bg-warning-surface px-3 py-2 text-[11px] text-warning">
						O intervalo contém {rangeSize} números únicos disponíveis. A
						quantidade será ajustada automaticamente.
					</p>
				)}
			</div>

			{/* [3] Results pane */}
			<div className="rounded-lg border border-border bg-card flex flex-col overflow-hidden min-h-64">
				<PaneHeader
					title={
						<>
							<Hash className="h-3.5 w-3.5" strokeWidth={1.75} />
							Resultado
						</>
					}
					badge={
						numbers.length > 0 ? (
							<span className="font-mono tabular-nums rounded border border-border bg-muted px-1.5 py-px text-[10px] text-muted-foreground">
								{numbers.length}
							</span>
						) : undefined
					}
					actions={
						numbers.length > 0 ? (
							<div className="flex items-center gap-1">
								{timestamp && (
									<span className="font-mono text-[11px] text-muted-foreground mr-1">
										{formatTime(timestamp)}
									</span>
								)}
								<CopyButton
									text={numbers.join("\n")}
									variant="ghost"
									size="icon-sm"
									iconOnly
								/>
								<Button
									variant="ghost"
									size="icon-sm"
									onClick={handleGenerate}
									aria-label="Gerar novamente"
								>
									<RefreshCw className="h-3.5 w-3.5" />
								</Button>
							</div>
						) : undefined
					}
				/>

				<div className="overflow-y-auto">
					{numbers.length === 0 ? (
						<div className="flex flex-col items-center justify-center gap-2 py-12 text-center text-sm text-muted-foreground">
							Configure o intervalo e clique em Gerar
						</div>
					) : numbers.length <= 10 ? (
						<div
							className="flex flex-wrap items-center justify-center gap-4 px-6 py-8"
							style={{
								background:
									"radial-gradient(circle at 50% 50%, oklch(from var(--primary) l c h / 0.06) 0%, transparent 60%)",
							}}
						>
							{numbers.map((n, i) => (
								<div
									// biome-ignore lint/suspicious/noArrayIndexKey: numbers can repeat, index is the correct key here
									key={i}
									className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-border bg-card shadow-sm"
								>
									<span
										className={cn(
											"font-bold tabular-nums tracking-tight leading-none",
											String(n).length <= 3 ? "text-4xl" : "text-2xl",
											i === 0 ? "text-primary" : "text-foreground",
										)}
									>
										{n}
									</span>
									<span className="absolute -left-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-card text-[10px] font-semibold text-muted-foreground">
										{i + 1}
									</span>
								</div>
							))}
						</div>
					) : (
						<div
							className={cn(
								"p-4 grid",
								COLS_CLASS[options.columns] ?? "grid-cols-5",
								GAP_CLASS[options.columns] ?? "gap-2",
							)}
						>
							{numbers.map((n, i) => (
								<div
									// biome-ignore lint/suspicious/noArrayIndexKey: numbers can repeat, index is the correct key here
									key={i}
									className={
										CELL_CLASS[options.columns] ??
										"rounded-md bg-muted px-2 py-1.5 text-center font-mono text-sm text-foreground"
									}
								>
									{n}
								</div>
							))}
						</div>
					)}
				</div>

				{numbers.length > 0 && (
					<div className="flex items-center gap-3 border-t border-border bg-muted/40 px-4 py-2 text-[11.5px] text-muted-foreground font-mono flex-wrap flex-1">
						<span>Espaço amostral: {rangeSize}</span>
						<span>·</span>
						<span>P individual: 1/{rangeSize}</span>
						<span>·</span>
						<span>Distribuição uniforme</span>
					</div>
				)}
			</div>
		</div>
	);
}
