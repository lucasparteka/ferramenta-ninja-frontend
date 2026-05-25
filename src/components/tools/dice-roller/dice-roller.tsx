/** biome-ignore-all lint/suspicious/noArrayIndexKey: static lists */
"use client";

import { Copy, Dice3, Shuffle, Trash2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PaneHeader } from "@/components/shared/pane-header";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-is-mobile";

const PIPS: Record<number, number[]> = {
	1: [4],
	2: [0, 8],
	3: [0, 4, 8],
	4: [0, 2, 6, 8],
	5: [0, 2, 4, 6, 8],
	6: [0, 2, 3, 5, 6, 8],
};

const CUBE_FACES = [
	{ value: 1, rotate: "rotateY(0deg)" },
	{ value: 6, rotate: "rotateY(180deg)" },
	{ value: 2, rotate: "rotateY(90deg)" },
	{ value: 5, rotate: "rotateY(-90deg)" },
	{ value: 3, rotate: "rotateX(-90deg)" },
	{ value: 4, rotate: "rotateX(90deg)" },
];

const TARGET: Record<number, { x: number; y: number }> = {
	1: { x: 0, y: 0 },
	2: { x: 0, y: -90 },
	3: { x: 90, y: 0 },
	4: { x: -90, y: 0 },
	5: { x: 0, y: 90 },
	6: { x: 0, y: 180 },
};

const ROLL_DURATION = 1500;

type HistoryEntry = {
	value: number;
	timestamp: number;
};

export function DiceRoller() {
	const isMobile = useIsMobile();
	const cubeSize = isMobile ? 130 : 180;
	const pipSize = isMobile ? 14 : 20;
	const facePadding = isMobile ? 13 : 18;
	const faceRadius = isMobile ? 12 : 16;
	const translateZ = cubeSize / 2;

	const [currentValue, setCurrentValue] = useState<number | null>(null);
	const [rolling, setRolling] = useState(false);
	const [history, setHistory] = useState<HistoryEntry[]>([]);
	const [cubeTransform, setCubeTransform] = useState(
		"rotateX(-15deg) rotateY(-20deg)",
	);
	const [transitionEnabled, setTransitionEnabled] = useState(false);
	const pendingRoll = useRef<{
		value: number;
		target: { x: number; y: number };
	} | null>(null);

	useEffect(() => {
		const timer = setTimeout(() => setTransitionEnabled(true), 50);
		return () => clearTimeout(timer);
	}, []);

	const stats = useMemo(() => {
		if (history.length === 0) return { total: 0, average: null, maxStreak: 0 };
		const total = history.length;
		const sum = history.reduce((a, h) => a + h.value, 0);
		const average = Math.round((sum / total) * 10) / 10;
		let maxStreak = 1;
		let currentStreak = 1;
		for (let i = 1; i < history.length; i++) {
			if (history[i]!.value === history[i - 1]!.value) {
				currentStreak++;
				maxStreak = Math.max(maxStreak, currentStreak);
			} else {
				currentStreak = 1;
			}
		}
		return { total, average, maxStreak };
	}, [history]);

	const frequencies = useMemo(() => {
		const freq = [0, 0, 0, 0, 0, 0];
		for (const h of history) {
			freq[h.value - 1]++;
		}
		return freq;
	}, [history]);

	const roll = useCallback(() => {
		if (rolling) return;
		const value = Math.floor(Math.random() * 6) + 1;
		const target = TARGET[value]!;
		pendingRoll.current = { value, target };
		setRolling(true);
		setTransitionEnabled(true);
		setCubeTransform(
			`rotateX(${target.x + 720}deg) rotateY(${target.y + 720}deg)`,
		);
	}, [rolling]);

	const handleTransitionEnd = useCallback(() => {
		const pending = pendingRoll.current;
		if (!pending) return;
		pendingRoll.current = null;
		const { x, y } = pending.target;
		setTransitionEnabled(false);
		setCubeTransform(`rotateX(${x}deg) rotateY(${y}deg)`);
		setRolling(false);
		setCurrentValue(pending.value);
		setHistory((prev) => [
			{ value: pending.value, timestamp: Date.now() },
			...prev,
		]);
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				setTransitionEnabled(true);
			});
		});
	}, []);

	useEffect(() => {
		const handler = (e: KeyboardEvent) => {
			if (e.code === "Space" && !e.repeat && !rolling) {
				const tag = (e.target as HTMLElement)?.tagName;
				if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
					e.preventDefault();
					roll();
				}
			}
		};
		window.addEventListener("keydown", handler);
		return () => window.removeEventListener("keydown", handler);
	}, [rolling, roll]);

	const clearHistory = useCallback(() => {
		setHistory([]);
		setCurrentValue(null);
		setCubeTransform("rotateX(-15deg) rotateY(-20deg)");
	}, []);

	const copyHistory = useCallback(() => {
		const text = history.map((h) => h.value).join("\n");
		navigator.clipboard.writeText(text);
	}, [history]);

	const maxFreq = Math.max(...frequencies, 1);

	return (
		<div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 lg:gap-6">
			<div className="rounded-lg border border-border bg-card">
				<PaneHeader
					title={
						<div className="flex gap-2 items-center">
							<Dice3 size={20} />
							Girar Dado
						</div>
					}
				/>
				<div className="flex flex-col items-center justify-center py-8 lg:py-12 relative min-h-120 lg:min-h-135">
					<div
						className="mb-10 lg:mb-14 relative"
						style={{ perspective: "800px", perspectiveOrigin: "50% 30%" }}
					>
						<div
							className="relative"
							onTransitionEnd={handleTransitionEnd}
							style={{
								width: cubeSize,
								height: cubeSize,
								transformStyle: "preserve-3d",
								transition: transitionEnabled
									? `transform ${ROLL_DURATION}ms cubic-bezier(0.22, 1, 0.36, 1)`
									: "none",
								transform: cubeTransform,
							}}
						>
							{CUBE_FACES.map((face) => (
								<div
									key={face.value}
									className="absolute top-0 left-0"
									style={{
										width: cubeSize,
										height: cubeSize,
										transform: `${face.rotate} translateZ(${translateZ}px)`,
										backfaceVisibility: "hidden",
										backgroundColor: "var(--background)",
										border: "2px solid var(--border)",
										borderRadius: faceRadius,
										display: "grid",
										gridTemplateColumns: "repeat(3, 1fr)",
										gridTemplateRows: "repeat(3, 1fr)",
										padding: facePadding,
									}}
								>
									{Array.from({ length: 9 }).map((_, i) => (
										<div
											key={i}
											className="self-center justify-self-center rounded-full"
											style={{
												width: pipSize,
												height: pipSize,
												backgroundColor: PIPS[face.value]!.includes(i)
													? "var(--foreground)"
													: "transparent",
											}}
										/>
									))}
								</div>
							))}
						</div>
					</div>
					<div className="text-center mb-6">
						<div className="text-xs text-muted-foreground mb-1">Resultado</div>
						<div
							className="font-bold leading-none tracking-tight tabular-nums"
							style={{
								fontSize: 64,
							}}
						>
							{currentValue !== null ? currentValue : "0"}
						</div>
					</div>
					<Button
						size="lg"
						onClick={roll}
						disabled={rolling}
						className="min-w-50"
					>
						<Shuffle className="mr-2 h-4 w-4" />
						{rolling ? "Girando..." : "Girar dado"}
					</Button>
					<div className="text-[11px] text-muted-foreground mt-2">
						pressione{" "}
						<kbd className="rounded border border-border bg-muted px-1.5 py-px text-[10px]">
							espaço
						</kbd>
					</div>
				</div>
			</div>
			<div className="flex flex-col gap-4">
				<div className="rounded-lg border border-border bg-card overflow-hidden">
					<PaneHeader title="Estatísticas" />
					<div className="grid grid-cols-3 gap-3 p-4">
						<div className="text-center">
							<div className="text-lg font-bold tabular-nums text-foreground">
								{stats.total}
							</div>
							<div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">
								Giros
							</div>
						</div>
						<div className="text-center">
							<div className="text-lg font-bold tabular-nums text-foreground">
								{stats.average !== null ? stats.average : "—"}
							</div>
							<div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">
								Média
							</div>
						</div>
						<div className="text-center">
							<div className="text-lg font-bold tabular-nums text-foreground">
								{stats.maxStreak}
							</div>
							<div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">
								Streak
							</div>
						</div>
					</div>
				</div>
				<div className="rounded-lg border border-border bg-card overflow-hidden">
					<PaneHeader title="Frequência" />
					<div className="flex items-end gap-2 p-4 h-24">
						{frequencies.map((count, i) => (
							<div
								key={i}
								className="flex-1 flex flex-col items-center gap-1 h-full justify-end"
							>
								<div
									className="w-full rounded-sm transition-all"
									style={{
										height: `${(count / maxFreq) * 100}%`,
										minHeight: count > 0 ? 4 : 0,
										backgroundColor:
											currentValue === i + 1
												? "var(--primary)"
												: "color-mix(in oklch, var(--primary) 20%, transparent)",
									}}
								/>
								<span className="text-[10px] text-muted-foreground tabular-nums">
									{i + 1}
								</span>
							</div>
						))}
					</div>
				</div>
				<div className="rounded-lg border border-border bg-card overflow-hidden flex flex-col">
					<PaneHeader
						title="Histórico"
						actions={
							history.length > 0 ? (
								<div className="flex items-center gap-1">
									<Button
										variant="ghost"
										size="icon-xs"
										onClick={copyHistory}
										aria-label="Copiar histórico"
									>
										<Copy className="h-3 w-3" />
									</Button>
									<Button
										variant="ghost"
										size="icon-xs"
										onClick={clearHistory}
										aria-label="Limpar histórico"
									>
										<Trash2 className="h-3 w-3" />
									</Button>
								</div>
							) : undefined
						}
					/>
					<div className="flex-1 overflow-y-auto max-h-60">
						{history.length === 0 ? (
							<div className="flex items-center justify-center py-8 text-xs text-muted-foreground">
								Nenhum giro ainda
							</div>
						) : (
							<div className="flex flex-col p-2 gap-1">
								{history.map((entry) => (
									<div
										key={`${entry.value}-${entry.timestamp}`}
										className="flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted/50"
									>
										<span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-xs font-bold tabular-nums">
											{entry.value}
										</span>
										<span className="text-xs text-muted-foreground">
											{(() => {
												const seconds = Math.floor(
													(Date.now() - entry.timestamp) / 1000,
												);
												if (seconds < 5) return "agora";
												if (seconds < 60) return `${seconds}s`;
												const minutes = Math.floor(seconds / 60);
												return `${minutes}m`;
											})()}
										</span>
										<div className="flex-1" />
										{entry.value === 6 && (
											<span className="rounded-full bg-emerald-500/10 px-2 py-px text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
												máx
											</span>
										)}
										{entry.value === 1 && (
											<span className="rounded-full bg-red-500/10 px-2 py-px text-[10px] font-medium text-red-600 dark:text-red-400">
												mín
											</span>
										)}
									</div>
								))}
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
