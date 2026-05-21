"use client";

import {
	Copy,
	History,
	Loader2,
	Plus,
	RefreshCcw,
	Shuffle,
	SlidersHorizontal,
	Trash2,
	Upload,
	Users,
	X,
} from "lucide-react";
import { useRef, useState } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { NumberStepper } from "@/components/shared/number-stepper";
import { PaneHeader } from "@/components/shared/pane-header";
import { SwitchRow } from "@/components/shared/switch-row";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { drawRandomItems } from "@/lib/random/draw";
import { cn } from "@/lib/utils";

type Participant = { id: string; name: string };
type Winner = { id: string; name: string };
type HistoryEntry = { id: string; winners: Winner[]; timestamp: Date };

type Options = {
	winnersCount: number;
	allowRepeat: boolean;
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

function initials(name: string): string {
	return name
		.split(" ")
		.map((w) => w[0])
		.slice(0, 2)
		.join("")
		.toUpperCase();
}

function formatTime(date: Date): string {
	const pad = (n: number) => String(n).padStart(2, "0");
	return `${pad(date.getDate())} ${MONTHS[date.getMonth()]} · ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function RandomPicker() {
	const idRef = useRef(0);
	function nextId() {
		return String(idRef.current++);
	}

	const [participants, setParticipants] = useState<Participant[]>([]);
	const [addInput, setAddInput] = useState("");
	const [options, setOptions] = useState<Options>({
		winnersCount: 1,
		allowRepeat: false,
	});
	const [currentWinners, setCurrentWinners] = useState<Winner[]>([]);
	const [currentTimestamp, setCurrentTimestamp] = useState<Date | null>(null);
	const [history, setHistory] = useState<HistoryEntry[]>([]);
	const [isDrawing, setIsDrawing] = useState(false);
	const [error, setError] = useState("");

	const fileInputRef = useRef<HTMLInputElement>(null);

	const drawnNames = new Set(
		history.flatMap((entry) => entry.winners.map((w) => w.name)),
	);
	const eligibleParticipants = options.allowRepeat
		? participants
		: participants.filter((p) => !drawnNames.has(p.name));
	const canDraw =
		!isDrawing &&
		(options.allowRepeat
			? participants.length > 0
			: eligibleParticipants.length > 0);
	const maxWinners = options.allowRepeat
		? 50
		: Math.max(1, eligibleParticipants.length);

	function handleAdd() {
		const name = addInput.trim();
		if (!name) return;
		setParticipants((prev) => [...prev, { id: nextId(), name }]);
		setAddInput("");
		setError("");
	}

	function handleAddKeyDown(e: React.KeyboardEvent) {
		if (e.key === "Enter") {
			e.preventDefault();
			handleAdd();
		}
	}

	function handleRemove(id: string) {
		setParticipants((prev) => prev.filter((p) => p.id !== id));
	}

	function handleCsvImport(e: React.ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = (ev) => {
			const parsed = (ev.target?.result as string)
				.split("\n")
				.flatMap((line) => line.split(","))
				.map((s) => s.trim().replace(/^["']|["']$/g, ""))
				.filter(Boolean);
			setParticipants((prev) => [
				...prev,
				...parsed.map((name) => ({ id: nextId(), name })),
			]);
		};
		reader.readAsText(file);
		e.target.value = "";
	}

	function handleDraw() {
		if (participants.length === 0) {
			setError("Adicione pelo menos um participante.");
			return;
		}
		if (!options.allowRepeat && eligibleParticipants.length === 0) {
			setError("Todos os participantes já foram sorteados.");
			return;
		}
		setError("");
		setIsDrawing(true);
		setTimeout(() => {
			const pool = options.allowRepeat ? participants : eligibleParticipants;
			const names = drawRandomItems(
				pool.map((p) => p.name),
				{
					winnersCount: options.winnersCount,
					allowRepeat: options.allowRepeat,
				},
			);
			const now = new Date();
			const newWinners = names.map((name) => ({ id: nextId(), name }));
			setCurrentWinners(newWinners);
			setCurrentTimestamp(now);
			setHistory((prev) => [
				...newWinners.map((w) => ({
					id: nextId(),
					winners: [w],
					timestamp: now,
				})),
				...prev,
			]);
			setIsDrawing(false);
		}, 400);
	}

	function handleRedo() {
		const count = currentWinners.length;
		setCurrentWinners([]);
		setCurrentTimestamp(null);
		setHistory((prev) => prev.slice(count));
		setError("");
	}

	function handleReset() {
		setHistory([]);
		setCurrentWinners([]);
		setCurrentTimestamp(null);
		setError("");
	}

	function handleClear() {
		setParticipants([]);
		setCurrentWinners([]);
		setCurrentTimestamp(null);
		setHistory([]);
		setError("");
	}

	function handleCopy(text: string) {
		navigator.clipboard.writeText(text).catch(() => {});
	}

	function setOpt<K extends keyof Options>(key: K, value: Options[K]) {
		setOptions((prev) => ({ ...prev, [key]: value }));
	}

	const sheetOptions = (
		<div className="px-4 pb-6 space-y-4">
			<SwitchRow
				label="Sem repetição"
				checked={!options.allowRepeat}
				onChange={(v) => setOpt("allowRepeat", !v)}
			/>
			<NumberStepper
				label="Vencedores"
				value={options.winnersCount}
				onChange={(v) => setOpt("winnersCount", v)}
				min={1}
				max={maxWinners}
			/>
			<Button
				variant="outline"
				size="sm"
				className="w-full"
				onClick={() => fileInputRef.current?.click()}
			>
				<Upload className="mr-1.5 h-3.5 w-3.5" />
				Importar CSV
			</Button>
		</div>
	);

	const leftPanel = (
		<div className="flex flex-col h-full">
			<PaneHeader
				title={
					<>
						<Users className="h-3.5 w-3.5" strokeWidth={1.75} />
						Participantes
					</>
				}
				badge={
					participants.length > 0 ? (
						<span className="font-mono tabular-nums rounded border border-border bg-muted px-1.5 py-px text-[10px] text-muted-foreground">
							{participants.length}
						</span>
					) : undefined
				}
				actions={
					<Button
						variant="ghost"
						size="icon-sm"
						aria-label="Limpar participantes"
						disabled={participants.length === 0}
						onClick={handleClear}
					>
						<Trash2 className="h-3.5 w-3.5" />
					</Button>
				}
			/>
			<div className="flex items-center gap-1 px-3 py-2 border-b border-border">
				<Input
					placeholder="Adicionar e pressionar Enter"
					value={addInput}
					onChange={(e) => setAddInput(e.target.value)}
					onKeyDown={handleAddKeyDown}
					className="h-8 text-xs"
				/>
				<Button
					variant="ghost"
					size="icon-sm"
					onClick={handleAdd}
					aria-label="Adicionar participante"
					disabled={!addInput.trim()}
				>
					<Plus className="h-3.5 w-3.5" />
				</Button>
			</div>
			<div className="flex-1 overflow-y-auto">
				{participants.length === 0 ? (
					<div className="flex flex-col items-center justify-center gap-1 min-h-[120px]">
						<Users
							className="h-5 w-5 text-muted-foreground"
							strokeWidth={1.75}
						/>
						<p className="text-xs text-muted-foreground">Nenhum participante</p>
					</div>
				) : (
					participants.map((p) => (
						<div
							key={p.id}
							className="flex items-center gap-2 px-3 py-1.5 hover:bg-muted/50"
						>
							<div className="h-6 w-6 shrink-0 rounded-full bg-muted flex items-center justify-center text-[10px] font-semibold text-muted-foreground">
								{initials(p.name)}
							</div>
							<span className="flex-1 min-w-0 truncate text-xs text-foreground">
								{p.name}
							</span>
							<button
								type="button"
								onClick={() => handleRemove(p.id)}
								aria-label={`Remover ${p.name}`}
								className="text-muted-foreground hover:text-destructive transition-colors"
							>
								<X className="h-3 w-3" />
							</button>
						</div>
					))
				)}
			</div>
		</div>
	);

	const centerPanel = (
		<div className="flex flex-col h-full">
			<PaneHeader
				title="Sorteio atual"
				actions={
					<div className="md:hidden">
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
					</div>
				}
			/>
			<div className="flex-1 flex flex-col items-center justify-center gap-8 p-6">
				{currentWinners.length === 0 ? (
					<div className="flex flex-col items-center gap-2 text-center">
						<p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
							Ganhador
						</p>
						<p className="mt-1 text-3xl font-semibold tracking-tight text-muted-foreground/25 select-none">
							—
						</p>
						<p className="font-mono text-xs text-muted-foreground/40 select-none">
							–
						</p>
					</div>
				) : currentWinners.length === 1 ? (
					<div className="flex flex-col items-center gap-2 text-center">
						<p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
							Ganhador
						</p>
						<div className="flex items-center gap-1 mt-1">
							<p className="text-3xl lg:text-5xl font-semibold tracking-tight text-foreground text-pretty">
								{currentWinners[0].name}
							</p>
							<CopyButton
								variant="ghost"
								size="icon-sm"
								text={currentWinners[0].name}
								aria-label="Copiar"
								iconOnly
							/>
						</div>
						{currentTimestamp && (
							<p className="font-mono text-xs text-muted-foreground">
								{formatTime(currentTimestamp)}
							</p>
						)}
					</div>
				) : (
					<div className="flex flex-col items-center gap-2 text-center">
						<p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
							Ganhadores
						</p>
						<div className="mt-1 flex flex-col gap-3">
							{currentWinners.map((w, i) => (
								<div
									key={w.id}
									className="flex items-center justify-center gap-2"
								>
									<span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-mono text-[10px] font-semibold text-primary select-none">
										{i + 1}
									</span>
									<span className="text-2xl font-semibold tracking-tight text-foreground">
										{w.name}
									</span>
									<CopyButton
										variant="ghost"
										size="icon-sm"
										aria-label="Copiar"
										text={w.name}
										iconOnly
									/>
								</div>
							))}
						</div>
						{currentTimestamp && (
							<p className="font-mono text-xs text-muted-foreground">
								{formatTime(currentTimestamp)}
							</p>
						)}
					</div>
				)}

				<div className="flex flex-col items-center gap-3">
					<div className="flex flex-wrap items-center justify-center gap-2">
						{currentWinners.length > 0 && (
							<Button
								variant="outline"
								onClick={handleRedo}
								disabled={isDrawing}
								size="sm"
							>
								<RefreshCcw className="mr-2 h-3.5 w-3.5" />
								Refazer
							</Button>
						)}
						<Button onClick={handleDraw} disabled={!canDraw} size="sm">
							{isDrawing ? (
								<Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
							) : (
								<Shuffle className="mr-2 h-3.5 w-3.5" />
							)}
							{isDrawing ? "Sorteando..." : "Sortear"}
						</Button>
					</div>
					{history.length > 0 && (
						<Button
							size="xs"
							variant="ghost"
							type="button"
							className="mt-5"
							onClick={handleReset}
						>
							Reiniciar sorteio
						</Button>
					)}
					{error && (
						<p className="text-xs text-destructive text-center">{error}</p>
					)}
				</div>
			</div>
		</div>
	);

	const rightPanel = (
		<div className="flex flex-col h-full">
			<PaneHeader
				title={
					<>
						<History className="h-3.5 w-3.5" strokeWidth={1.75} />
						Histórico
					</>
				}
				badge={
					history.length > 0 ? (
						<span className="font-mono tabular-nums rounded border border-border bg-muted px-1.5 py-px text-[10px] text-muted-foreground">
							{history.length}
						</span>
					) : undefined
				}
			/>
			<div className="flex-1 overflow-y-auto divide-y divide-border">
				{history.length === 0 ? (
					<div className="flex items-center justify-center min-h-[120px]">
						<p className="text-xs text-muted-foreground">
							Nenhum sorteio realizado
						</p>
					</div>
				) : (
					history.map((entry, i) => (
						<div key={entry.id} className="flex items-center gap-3 px-3 py-3">
							<div
								className={cn(
									"h-7 w-7 shrink-0 rounded-full flex items-center justify-center text-[10px] font-semibold",
									i === 0
										? "bg-primary/10 text-primary"
										: "bg-muted text-muted-foreground",
								)}
							>
								{initials(entry.winners[0].name)}
							</div>
							<div className="flex-1 min-w-0">
								<p className="text-xs font-medium truncate">
									{entry.winners[0].name}
								</p>
								<p className="font-mono text-[11px] text-muted-foreground">
									{formatTime(entry.timestamp)}
								</p>
							</div>
						</div>
					))
				)}
			</div>
		</div>
	);

	return (
		<div className="flex flex-col gap-3.5">
			<input
				ref={fileInputRef}
				type="file"
				accept=".csv,.txt"
				onChange={handleCsvImport}
				className="sr-only"
				aria-label="Importar CSV"
			/>

			{/* Options bar — desktop only */}
			<div className="hidden md:flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-2.5">
				<span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
					Opções
				</span>
				<button
					type="button"
					onClick={() => setOpt("allowRepeat", !options.allowRepeat)}
					className={cn(
						"flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition-colors",
						!options.allowRepeat
							? "border-primary/30 bg-primary/5 text-primary"
							: "border-border text-muted-foreground hover:bg-muted",
					)}
				>
					<span
						className={cn(
							"h-1.5 w-1.5 rounded-full",
							!options.allowRepeat ? "bg-primary" : "bg-muted-foreground",
						)}
					/>
					Sem repetição
				</button>
				<div className="w-px h-4 bg-border" />
				<NumberStepper
					label="Vencedores"
					value={options.winnersCount}
					onChange={(v) => setOpt("winnersCount", v)}
					min={1}
					max={maxWinners}
				/>
				<div className="flex-1" />
				<Button
					variant="outline"
					size="sm"
					onClick={() => fileInputRef.current?.click()}
				>
					<Upload className="mr-1.5 h-3.5 w-3.5" />
					Importar CSV
				</Button>
			</div>

			{/* Panels */}
			<div className="grid grid-cols-1 lg:grid-cols-[300px_1fr_280px] gap-3.5">
				<div className="rounded-lg border border-border bg-card flex flex-col overflow-hidden min-h-96 lg:min-h-[500px]">
					{leftPanel}
				</div>
				<div className="rounded-lg border border-border bg-card flex flex-col overflow-hidden min-h-96 lg:min-h-[500px]">
					{centerPanel}
				</div>
				<div className="rounded-lg border border-border bg-card flex flex-col overflow-hidden min-h-96 lg:min-h-[500px]">
					{rightPanel}
				</div>
			</div>
		</div>
	);
}
