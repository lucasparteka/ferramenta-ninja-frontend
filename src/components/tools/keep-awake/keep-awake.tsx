"use client";

import { Battery, Clock, MoonStar, Sun } from "lucide-react";
import {
	type ReactNode,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { cn } from "@/lib/utils";

type Duration = "15min" | "30min" | "1h" | "2h" | "infinite";

const DURATION_OPTIONS = [
	{ key: "15min" as Duration, num: "15", unit: "min", ms: 15 * 60_000 },
	{ key: "30min" as Duration, num: "30", unit: "min", ms: 30 * 60_000 },
	{ key: "1h" as Duration, num: "1", unit: "hora", ms: 60 * 60_000 },
	{ key: "2h" as Duration, num: "2", unit: "horas", ms: 120 * 60_000 },
	{ key: "infinite" as Duration, num: "∞", unit: "indef.", ms: null },
] as const;

function formatMs(ms: number): string {
	const totalSeconds = Math.floor(ms / 1000);
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;
	const pad = (n: number) => String(n).padStart(2, "0");
	return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

export function KeepAwake() {
	const [isActive, setIsActive] = useState(false);
	const [remainingMs, setRemainingMs] = useState(0);
	const [duration, setDuration] = useState<Duration>("infinite");
	const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
	const [isTabVisible, setIsTabVisible] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const wakeLockRef = useRef<WakeLockSentinel | null>(null);
	const videoRef = useRef<HTMLVideoElement | null>(null);
	const rafRef = useRef<number>(0);
	const lastTsRef = useRef<number>(0);
	const remainingRef = useRef(0);
	const isActiveRef = useRef(false);
	isActiveRef.current = isActive;

	const selectedOption = DURATION_OPTIONS.find((o) => o.key === duration)!;
	const isInfinite = duration === "infinite";
	const totalTimedMs = selectedOption.ms ?? 0;

	const requestWakeLock = useCallback(async () => {
		try {
			if ("wakeLock" in navigator) {
				const sentinel = await navigator.wakeLock.request("screen");
				wakeLockRef.current = sentinel;
				sentinel.addEventListener("release", () => {
					wakeLockRef.current = null;
					if (isActiveRef.current) {
						requestWakeLock().catch(() => {});
					}
				});
				return;
			}
		} catch {
			// fallback abaixo
		}

		if (!videoRef.current) {
			const video = document.createElement("video");
			video.src =
				"data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAAIZnJlZQAACKBtZGF0AAAC";
			video.loop = true;
			video.muted = true;
			video.playsInline = true;
			video.setAttribute("playsinline", "true");
			video.style.width = "1px";
			video.style.height = "1px";
			video.style.opacity = "0";
			video.style.position = "fixed";
			video.style.pointerEvents = "none";
			document.body.appendChild(video);
			videoRef.current = video;
		}
		void videoRef.current.play();
	}, []);

	const releaseWakeLock = useCallback(() => {
		if (wakeLockRef.current) {
			wakeLockRef.current.release().catch(() => {});
			wakeLockRef.current = null;
		}
		if (videoRef.current) {
			videoRef.current.pause();
		}
	}, []);

	const stopTimers = useCallback(() => {
		if (rafRef.current) {
			cancelAnimationFrame(rafRef.current);
			rafRef.current = 0;
		}
		lastTsRef.current = 0;
	}, []);

	const tick = useCallback(
		(ts: number) => {
			if (!lastTsRef.current) lastTsRef.current = ts;
			const delta = ts - lastTsRef.current;
			lastTsRef.current = ts;

			if (!isInfinite) {
				remainingRef.current -= delta;
				if (remainingRef.current <= 0) {
					remainingRef.current = 0;
					setRemainingMs(0);
					releaseWakeLock();
					stopTimers();
					setIsActive(false);
					return;
				}
				setRemainingMs(remainingRef.current);
			}

			rafRef.current = requestAnimationFrame(tick);
		},
		[isInfinite, releaseWakeLock, stopTimers],
	);

	const activate = useCallback(async () => {
		setError(null);
		try {
			await requestWakeLock();
		} catch {
			setError("Não foi possível manter a tela ligada neste dispositivo.");
			return;
		}

		setIsActive(true);
		if (!isInfinite) {
			remainingRef.current = totalTimedMs;
			setRemainingMs(totalTimedMs);
		}
		lastTsRef.current = 0;
		rafRef.current = requestAnimationFrame(tick);
	}, [requestWakeLock, isInfinite, totalTimedMs, tick]);

	const deactivate = useCallback(() => {
		releaseWakeLock();
		stopTimers();
		setIsActive(false);
		setRemainingMs(0);
		remainingRef.current = 0;
	}, [releaseWakeLock, stopTimers]);

	useEffect(() => {
		const onVisibilityChange = () => {
			setIsTabVisible(document.visibilityState === "visible");
			if (document.visibilityState === "visible" && isActiveRef.current) {
				requestWakeLock();
			}
		};
		document.addEventListener("visibilitychange", onVisibilityChange);

		const onWindowFocus = () => {
			if (isActiveRef.current) {
				requestWakeLock();
			}
		};
		window.addEventListener("focus", onWindowFocus);

		return () => {
			document.removeEventListener("visibilitychange", onVisibilityChange);
			window.removeEventListener("focus", onWindowFocus);
			releaseWakeLock();
			stopTimers();
			if (videoRef.current) {
				videoRef.current.remove();
				videoRef.current = null;
			}
		};
	}, [releaseWakeLock, stopTimers, requestWakeLock]);

	useEffect(() => {
		if (!("getBattery" in navigator)) return;
		type BatteryManager = {
			level: number;
			addEventListener: (e: string, fn: () => void) => void;
			removeEventListener: (e: string, fn: () => void) => void;
		};
		let batteryObj: BatteryManager | null = null;
		const update = () => {
			if (batteryObj) setBatteryLevel(Math.round(batteryObj.level * 100));
		};
		(navigator as { getBattery: () => Promise<BatteryManager> })
			.getBattery()
			.then((b) => {
				batteryObj = b;
				update();
				b.addEventListener("levelchange", update);
			});
		return () => {
			batteryObj?.removeEventListener("levelchange", update);
		};
	}, []);

	const handleToggle = () => {
		if (isActive) {
			deactivate();
		} else {
			void activate();
		}
	};

	const handleDurationChange = (d: Duration) => {
		if (isActive) deactivate();
		setDuration(d);
	};

	const infoRows = [
		{
			icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
			label: "Restante",
			value: isInfinite ? "∞" : formatMs(remainingMs),
			valueClass: "font-mono",
		},
		...(batteryLevel !== null
			? [
					{
						icon: <Battery className="w-3.5 h-3.5 shrink-0" />,
						label: "Bateria",
						value: `${batteryLevel}%`,
						valueClass: "",
					},
				]
			: []),
		{
			icon: null as ReactNode,
			label: "Aba ativa",
			value: isTabVisible ? "✓" : "–",
			valueClass: isTabVisible ? "text-green-600" : "text-muted-foreground",
		},
	];

	return (
		<div className="flex items-center justify-center py-10">
			<div className="flex flex-col items-center gap-8 w-full">
				{/* Status header */}
				<div className="text-center max-w-lg">
					<p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
						Status
					</p>
					<h2 className="text-4xl font-bold tracking-tight mt-1.5">
						{isActive ? "Tela permanece ligada" : "Tela apagará normalmente"}
					</h2>
					<p className="text-sm text-muted-foreground mt-2">
						{isActive
							? "O computador não vai dormir enquanto esta aba estiver aberta."
							: "Ative para impedir suspensão ou bloqueio automático."}
					</p>
				</div>

				{/* Big pill switch */}
				<button
					type="button"
					onClick={handleToggle}
					aria-label={isActive ? "Desativar" : "Ativar"}
					className="flex items-center gap-6 px-8 py-5 bg-white dark:bg-neutral-900 rounded-full border shadow-sm cursor-pointer hover:shadow-md transition-shadow"
				>
					<MoonStar className="w-5 h-5 text-foreground" />
					<div
						className={cn(
							"relative w-22 h-12 rounded-full transition-colors duration-300",
							isActive ? "bg-primary" : "bg-muted",
						)}
					>
						<div
							className={cn(
								"absolute top-1 w-10 h-10 rounded-full bg-white shadow-md transition-all duration-300",
								isActive ? "left-11.5" : "left-1",
							)}
						/>
					</div>
					<Sun className="w-5 h-5 text-foreground" />
				</button>

				{/* Duration cards */}
				<div className="grid grid-cols-5 gap-2.5 w-full max-w-lg">
					{DURATION_OPTIONS.map((opt) => (
						<button
							key={opt.key}
							type="button"
							onClick={() => handleDurationChange(opt.key)}
							className={cn(
								"py-4 rounded-xl border text-center transition-all",
								duration === opt.key
									? "border-primary bg-white dark:bg-neutral-900 shadow-primary shadow-xl"
									: "border-border hover:bg-muted/50",
							)}
						>
							<p
								className={cn(
									"text-[28px] font-bold leading-none tabular-nums",
									duration === opt.key ? "text-primary" : "text-foreground",
								)}
							>
								{opt.num}
							</p>
							<p className="text-[11px] text-muted-foreground mt-1">
								{opt.unit}
							</p>
						</button>
					))}
				</div>
				<div className="sm:hidden w-full max-w-70 bg-white dark:bg-neutral-900 rounded-2xl border text-sm divide-y divide-border overflow-hidden">
					{infoRows.map((row, i) => (
						<div
							// biome-ignore lint/suspicious/noArrayIndexKey: static list
							key={i}
							className="flex items-center justify-between px-4 py-3"
						>
							<div className="flex items-center gap-2 text-muted-foreground">
								{row.icon}
								<span>{row.label}</span>
							</div>
							<span
								className={cn("font-semibold tabular-nums", row.valueClass)}
							>
								{row.value}
							</span>
						</div>
					))}
				</div>

				<div className="hidden sm:flex items-center gap-3.5 px-4 py-2.5 bg-white dark:bg-neutral-900 rounded-full border text-sm">
					{infoRows.map((row, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: static list
						<div key={i} className="contents">
							{i > 0 && <div className="w-px h-3.5 bg-border shrink-0" />}
							<div className="flex items-center gap-1.5">
								{row.icon}
								<span className="text-muted-foreground">{row.label}</span>
								<span
									className={cn("font-semibold tabular-nums", row.valueClass)}
								>
									{row.value}
								</span>
							</div>
						</div>
					))}
				</div>
				{error && <p className="text-sm text-destructive">{error}</p>}
			</div>
		</div>
	);
}
