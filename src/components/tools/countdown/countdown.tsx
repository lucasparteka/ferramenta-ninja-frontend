"use client";

import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { NumberInput } from "@/components/shared/number-input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PRESETS = [
	{ label: "1 min", seconds: 60 },
	{ label: "5 min", seconds: 300 },
	{ label: "10 min", seconds: 600 },
	{ label: "30 min", seconds: 1800 },
	{ label: "50 min", seconds: 3000 },
	{ label: "1 hora", seconds: 3600 },
];

const RADIUS = 120;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function formatTime(totalSeconds: number) {
	const h = Math.floor(totalSeconds / 3600);
	const m = Math.floor((totalSeconds % 3600) / 60);
	const s = totalSeconds % 60;
	return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function Countdown() {
	const [totalTime, setTotalTime] = useState(0);
	const [timeLeft, setTimeLeft] = useState(0);
	const [isRunning, setIsRunning] = useState(false);
	const [isPaused, setIsPaused] = useState(false);
	const [soundEnabled, setSoundEnabled] = useState(true);
	const [activePreset, setActivePreset] = useState<number | null>(null);
	const [customHours, setCustomHours] = useState(0);
	const [customMinutes, setCustomMinutes] = useState(0);
	const [customSeconds, setCustomSeconds] = useState(0);

	const endTimeRef = useRef<number>(0);
	const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
	const finishedRef = useRef(false);

	const clearTimer = useCallback(() => {
		if (intervalRef.current) {
			clearInterval(intervalRef.current);
			intervalRef.current = null;
		}
	}, []);

	const playBeep = useCallback(() => {
		if (!soundEnabled) return;
		try {
			const AudioCtx =
				window.AudioContext ||
				(
					window as unknown as {
						webkitAudioContext: typeof AudioContext;
					}
				).webkitAudioContext;
			if (!AudioCtx) return;
			const ctx = new AudioCtx();
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.type = "sine";
			osc.frequency.value = 880;
			gain.gain.setValueAtTime(0.5, ctx.currentTime);
			gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);
			osc.start(ctx.currentTime);
			osc.stop(ctx.currentTime + 2.5);
			setTimeout(() => ctx.close(), 2600);
		} catch {
			// Silently fail if audio is not supported
		}
	}, [soundEnabled]);

	const tick = useCallback(() => {
		const now = Date.now();
		const remaining = Math.max(0, Math.ceil((endTimeRef.current - now) / 1000));
		setTimeLeft(remaining);
		if (remaining <= 0) {
			clearTimer();
			setIsRunning(false);
			setIsPaused(false);
			finishedRef.current = true;
			playBeep();
		}
	}, [clearTimer, playBeep]);

	const startTimer = useCallback(
		(seconds: number) => {
			if (seconds <= 0) return;
			clearTimer();
			finishedRef.current = false;
			const now = Date.now();
			endTimeRef.current = now + seconds * 1000;
			setTotalTime(seconds);
			setTimeLeft(seconds);
			setIsRunning(true);
			setIsPaused(false);
			intervalRef.current = setInterval(tick, 100);
		},
		[clearTimer, tick],
	);

	const handleStart = useCallback(() => {
		let seconds = 0;
		if (activePreset !== null) {
			seconds = PRESETS[activePreset].seconds;
		} else {
			seconds = customHours * 3600 + customMinutes * 60 + customSeconds;
		}
		if (seconds > 0) {
			startTimer(seconds);
		}
	}, [activePreset, customHours, customMinutes, customSeconds, startTimer]);

	const handlePauseResume = useCallback(() => {
		if (isPaused) {
			const now = Date.now();
			endTimeRef.current = now + timeLeft * 1000;
			setIsPaused(false);
			intervalRef.current = setInterval(tick, 100);
		} else {
			clearTimer();
			setIsPaused(true);
		}
	}, [isPaused, timeLeft, clearTimer, tick]);

	const handleReset = useCallback(() => {
		clearTimer();
		setIsRunning(false);
		setIsPaused(false);
		finishedRef.current = false;
		let seconds = 0;
		if (activePreset !== null) {
			seconds = PRESETS[activePreset].seconds;
		} else {
			seconds = customHours * 3600 + customMinutes * 60 + customSeconds;
		}
		setTotalTime(seconds);
		setTimeLeft(seconds);
	}, [activePreset, customHours, customMinutes, customSeconds, clearTimer]);

	useEffect(() => {
		return () => clearTimer();
	}, [clearTimer]);

	useEffect(() => {
		if (!isRunning) {
			let seconds = 0;
			if (activePreset !== null) {
				seconds = PRESETS[activePreset].seconds;
			} else {
				seconds = customHours * 3600 + customMinutes * 60 + customSeconds;
			}
			setTotalTime(seconds);
			if (!finishedRef.current) {
				setTimeLeft(seconds);
			} else {
				finishedRef.current = false;
			}
		}
	}, [activePreset, customHours, customMinutes, customSeconds, isRunning]);

	const progressOffset =
		totalTime > 0 ? CIRCUMFERENCE * (1 - timeLeft / totalTime) : CIRCUMFERENCE;

	return (
		<div className="mx-auto flex w-full max-w-md flex-col items-center gap-6">
			{/* Presets */}
			<div className="grid w-full grid-cols-3 gap-2 sm:grid-cols-6">
				{PRESETS.map((preset, idx) => (
					<Button
						key={preset.label}
						variant={activePreset === idx ? "default" : "outline"}
						size="sm"
						onClick={() => {
							setActivePreset(idx);
						}}
						disabled={isRunning && !isPaused}
					>
						{preset.label}
					</Button>
				))}
			</div>

			{/* Divider */}
			<div className="flex w-full items-center gap-3">
				<div className="h-px flex-1 bg-border" />
				<span className="whitespace-nowrap text-xs text-muted-foreground">
					ou informe o tempo
				</span>
				<div className="h-px flex-1 bg-border" />
			</div>

			{/* Custom Inputs */}
			<div className="grid w-full grid-cols-3 gap-3">
				<div className="flex flex-col gap-1">
					<label
						htmlFor="custom-hours"
						className="text-xs font-medium text-muted-foreground"
					>
						Horas
					</label>
					<NumberInput
						id="custom-hours"
						value={customHours}
						onChange={(v) => {
							setCustomHours(v);
							setActivePreset(null);
						}}
						min={0}
						max={200}
						disabled={isRunning && !isPaused}
						aria-label="Horas"
					/>
				</div>
				<div className="flex flex-col gap-1">
					<label
						htmlFor="custom-minutes"
						className="text-xs font-medium text-muted-foreground"
					>
						Minutos
					</label>
					<NumberInput
						id="custom-minutes"
						value={customMinutes}
						onChange={(v) => {
							setCustomMinutes(v);
							setActivePreset(null);
						}}
						min={0}
						max={59}
						disabled={isRunning && !isPaused}
						aria-label="Minutos"
					/>
				</div>
				<div className="flex flex-col gap-1">
					<label
						htmlFor="custom-seconds"
						className="text-xs font-medium text-muted-foreground"
					>
						Segundos
					</label>
					<NumberInput
						id="custom-seconds"
						value={customSeconds}
						onChange={(v) => {
							setCustomSeconds(v);
							setActivePreset(null);
						}}
						min={0}
						max={59}
						disabled={isRunning && !isPaused}
						aria-label="Segundos"
					/>
				</div>
			</div>

			{/* Circle */}
			<div className="relative">
				<svg
					width={280}
					height={280}
					viewBox="0 0 280 280"
					className="-rotate-90"
					role="img"
					aria-label="Progresso da contagem regressiva"
				>
					<circle
						cx={140}
						cy={140}
						r={RADIUS}
						fill="none"
						stroke="currentColor"
						strokeWidth={8}
						className="text-muted-foreground"
						opacity={0.2}
					/>
					<circle
						cx={140}
						cy={140}
						r={RADIUS}
						fill="none"
						stroke="currentColor"
						strokeWidth={8}
						strokeLinecap="round"
						strokeDasharray={CIRCUMFERENCE}
						strokeDashoffset={progressOffset}
						className="text-primary transition-all duration-100 ease-linear"
					/>
				</svg>
				<div className="absolute inset-0 flex items-center justify-center">
					<span
						className={cn(
							"text-5xl font-bold tabular-nums tracking-tight",
							timeLeft === 0 && totalTime > 0
								? "text-destructive"
								: "text-foreground",
						)}
					>
						{formatTime(timeLeft)}
					</span>
				</div>
			</div>

			{/* Controls */}
			<div className="flex w-full items-center justify-center gap-3">
				{!isRunning || isPaused ? (
					<Button
						onClick={isPaused ? handlePauseResume : handleStart}
						disabled={timeLeft === 0 && !isPaused}
						size="lg"
						className="gap-2"
					>
						<Play className="h-5 w-5" />
						{isPaused ? "Retomar" : "Iniciar"}
					</Button>
				) : (
					<Button
						onClick={handlePauseResume}
						variant="secondary"
						size="lg"
						className="gap-2"
					>
						<Pause className="h-5 w-5" />
						Pausar
					</Button>
				)}

				<Button
					onClick={handleReset}
					variant="secondary"
					size="lg"
					className="gap-2"
				>
					<RotateCcw className="h-5 w-5" />
					Resetar
				</Button>

				<Button
					onClick={() => setSoundEnabled((v) => !v)}
					variant="ghost"
					size="icon"
					aria-label={soundEnabled ? "Desativar som" : "Ativar som"}
					className="shrink-0"
				>
					{soundEnabled ? (
						<Volume2 className="h-5 w-5" />
					) : (
						<VolumeX className="h-5 w-5" />
					)}
				</Button>
			</div>
		</div>
	);
}
