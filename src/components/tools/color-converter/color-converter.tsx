"use client";

import { Shuffle } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { OptionSwitch } from "@/components/shared/option-switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	formatForModel,
	hexToRgb,
	type InputModel,
	parseColorInput,
	rawHsvToRgb,
	rgbToCmyk,
	rgbToHex,
	rgbToHsl,
	rgbToHsv,
	rgbToHwb,
	rgbToLab,
	rgbToLch,
	rgbToOklab,
	rgbToOklch,
	rgbToRawHsv,
	rgbToXyz,
	toCmykString,
	toCssHsl,
	toCssHwb,
	toCssLab,
	toCssLch,
	toCssOklab,
	toCssOklch,
	toCssRgb,
	toHslString,
	toHsvString,
	toHwbString,
	toLabString,
	toLchString,
	toOklabString,
	toOklchString,
	toRgbString,
	toXyzString,
} from "@/lib/color/color-converter";

interface RawHSV {
	h: number;
	s: number;
	v: number;
}

function SVSquare({
	h,
	s,
	v,
	onChange,
}: {
	h: number;
	s: number;
	v: number;
	onChange: (sv: { s: number; v: number }) => void;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const dragging = useRef(false);

	const move = useCallback(
		(e: PointerEvent | React.PointerEvent) => {
			if (!ref.current) return;
			const rect = ref.current.getBoundingClientRect();
			const clientX =
				"touches" in e
					? (e as unknown as TouchEvent).touches[0].clientX
					: e.clientX;
			const clientY =
				"touches" in e
					? (e as unknown as TouchEvent).touches[0].clientY
					: e.clientY;
			const ns = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
			const nv = Math.max(
				0,
				Math.min(1, 1 - (clientY - rect.top) / rect.height),
			);
			onChange({ s: ns, v: nv });
		},
		[onChange],
	);

	useEffect(() => {
		const up = () => {
			dragging.current = false;
		};
		const mv = (e: PointerEvent) => {
			if (dragging.current) {
				e.preventDefault();
				move(e);
			}
		};
		window.addEventListener("pointermove", mv);
		window.addEventListener("pointerup", up);
		return () => {
			window.removeEventListener("pointermove", mv);
			window.removeEventListener("pointerup", up);
		};
	}, [move]);

	const rgb = rawHsvToRgb(h, s, v);
	const thumbColor = `rgb(${Math.round(rgb.r)} ${Math.round(rgb.g)} ${Math.round(rgb.b)})`;

	return (
		<div
			ref={ref}
			className="relative w-full rounded-xl border border-border cursor-crosshair select-none touch-none overflow-hidden"
			style={{ background: `hsl(${h} 100% 50%)`, aspectRatio: "6/3" }}
			onPointerDown={(e) => {
				dragging.current = true;
				ref.current?.setPointerCapture(e.pointerId);
				move(e);
			}}
		>
			<div
				className="absolute inset-0 pointer-events-none"
				style={{ background: "linear-gradient(to right, #fff, transparent)" }}
			/>
			<div
				className="absolute inset-0 pointer-events-none"
				style={{ background: "linear-gradient(to top, #000, transparent)" }}
			/>
			<div
				className="absolute w-4 h-4 rounded-full border-2 border-white pointer-events-none"
				style={{
					left: `${s * 100}%`,
					top: `${(1 - v) * 100}%`,
					transform: "translate(-50%, -50%)",
					background: thumbColor,
					boxShadow: "0 0 0 1px rgba(0,0,0,0.3), 0 1px 4px rgba(0,0,0,0.25)",
				}}
			/>
		</div>
	);
}

function HueSlider({
	h,
	onChange,
}: {
	h: number;
	onChange: (h: number) => void;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const dragging = useRef(false);

	const move = useCallback(
		(e: PointerEvent | React.PointerEvent) => {
			if (!ref.current) return;
			const r = ref.current.getBoundingClientRect();
			const x = e.clientX - r.left;
			onChange(Math.max(0, Math.min(360, (x / r.width) * 360)));
		},
		[onChange],
	);

	useEffect(() => {
		const up = () => {
			dragging.current = false;
		};
		const mv = (e: PointerEvent) => {
			if (dragging.current) {
				e.preventDefault();
				move(e);
			}
		};
		window.addEventListener("pointermove", mv);
		window.addEventListener("pointerup", up);
		return () => {
			window.removeEventListener("pointermove", mv);
			window.removeEventListener("pointerup", up);
		};
	}, [move]);

	return (
		<div
			ref={ref}
			className="relative w-full h-3.5 rounded-full cursor-pointer select-none touch-none border border-border"
			style={{
				background:
					"linear-gradient(to right, hsl(0 100% 50%), hsl(60 100% 50%), hsl(120 100% 50%), hsl(180 100% 50%), hsl(240 100% 50%), hsl(300 100% 50%), hsl(360 100% 50%))",
			}}
			onPointerDown={(e) => {
				dragging.current = true;
				ref.current?.setPointerCapture(e.pointerId);
				move(e);
			}}
		>
			<div
				className="absolute top-1/2 size-4.5 rounded-full border-2 border-white pointer-events-none"
				style={{
					left: `${(h / 360) * 100}%`,
					transform: "translate(-50%, -50%)",
					background: `hsl(${h} 100% 50%)`,
					boxShadow: "0 0 0 1px rgba(0,0,0,0.25), 0 1px 4px rgba(0,0,0,0.25)",
				}}
			/>
		</div>
	);
}

function FormatRow({
	label,
	value,
	cssLabel,
}: {
	label: string;
	value: string;
	cssLabel?: boolean;
}) {
	return (
		<div
			className="grid items-center gap-3 px-4 py-3 bg-card transition-colors duration-150 hover:bg-muted/40"
			style={{ gridTemplateColumns: "80px 1fr auto" }}
		>
			<span
				className={`text-[11px] font-bold tracking-widest uppercase ${cssLabel ? "font-mono text-emerald-600 tracking-normal normal-case text-xs" : "text-muted-foreground"}`}
			>
				{label}
			</span>
			<span className="font-mono text-[13.5px] text-foreground truncate tabular-nums">
				{value}
			</span>
			<CopyButton text={value} size="xs" variant="outline" />
		</div>
	);
}

const SWATCHES = [
	"#10B981",
	"#0EA5E9",
	"#6366F1",
	"#EC4899",
	"#F59E0B",
	"#EF4444",
	"#84CC16",
	"#A855F7",
	"#3B82F6",
	"#14B8A6",
	"#F43F5E",
	"#0F172A",
];

const INPUT_MODELS: InputModel[] = ["HEX", "RGB", "HSL", "HSV", "CMYK"];

const MODEL_HINTS: Record<InputModel, string> = {
	HEX: "Aceita #RGB ou #RRGGBB",
	RGB: "Três números entre 0 e 255",
	HSL: "Matiz 0–360°, saturação e luminosidade em %",
	HSV: "Matiz 0–360°, saturação e valor em %",
	CMYK: "Quatro valores em %, separados por vírgula",
};

export function ColorConverter() {
	const [hsv, setHsv] = useState<RawHSV>({ h: 159.8, s: 0.5, v: 1.0 });

	const setH = useCallback((h: number) => setHsv((p) => ({ ...p, h })), []);
	const setSV = useCallback(
		(sv: { s: number; v: number }) => setHsv((p) => ({ ...p, ...sv })),
		[],
	);

	const [model, setModel] = useState<InputModel>("HEX");
	const [draft, setDraft] = useState("");
	const [draftFocused, setDraftFocused] = useState(false);

	const rawRgb = useMemo(() => rawHsvToRgb(hsv.h, hsv.s, hsv.v), [hsv]);
	const r = Math.round(rawRgb.r),
		g = Math.round(rawRgb.g),
		b = Math.round(rawRgb.b);

	const hex = useMemo(() => rgbToHex({ r, g, b }).toUpperCase(), [r, g, b]);
	const hsl = useMemo(() => rgbToHsl({ r, g, b }), [r, g, b]);
	const hsvRounded = useMemo(() => rgbToHsv({ r, g, b }), [r, g, b]);
	const hwb = useMemo(() => rgbToHwb(r, g, b), [r, g, b]);
	const cmyk = useMemo(() => rgbToCmyk({ r, g, b }), [r, g, b]);
	const lab = useMemo(() => rgbToLab(r, g, b), [r, g, b]);
	const lch = useMemo(() => rgbToLch(r, g, b), [r, g, b]);
	const oklab = useMemo(() => rgbToOklab(r, g, b), [r, g, b]);
	const oklch = useMemo(() => rgbToOklch(r, g, b), [r, g, b]);
	const xyz = useMemo(() => rgbToXyz(r, g, b), [r, g, b]);

	useEffect(() => {
		if (!draftFocused) setDraft(formatForModel(model, r, g, b));
	}, [model, r, g, b, draftFocused]);

	const commitDraft = useCallback(
		(raw: string) => {
			const parsed = parseColorInput(model, raw);
			if (!parsed) return;
			const next = rgbToRawHsv(parsed.r, parsed.g, parsed.b);
			setHsv((p) => ({
				h: next.s === 0 ? p.h : next.h,
				s: next.s,
				v: next.v,
			}));
		},
		[model],
	);

	const randomize = () => {
		setHsv({
			h: Math.random() * 360,
			s: 0.4 + Math.random() * 0.6,
			v: 0.55 + Math.random() * 0.4,
		});
	};

	const applySwatchHex = (swatchHex: string) => {
		const rgb = hexToRgb(swatchHex);
		if (!rgb) return;
		const next = rgbToRawHsv(rgb.r, rgb.g, rgb.b);
		setHsv((p) => ({ h: next.s === 0 ? p.h : next.h, s: next.s, v: next.v }));
	};

	const previewRgb = `rgb(${r} ${g} ${b})`;

	return (
		<div className="flex flex-col gap-5">
			<section className="bg-card border border-border rounded-md overflow-hidden">
				<div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
					<span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-muted-foreground">
						Entrada
					</span>
					<Button variant="outline" onClick={randomize} size="sm">
						<Shuffle className="w-3.5 h-3.5" />
						Aleatório
					</Button>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5">
					<div className="flex flex-col gap-3.5">
						<SVSquare h={hsv.h} s={hsv.s} v={hsv.v} onChange={setSV} />
						<HueSlider h={hsv.h} onChange={setH} />
						<div className="grid grid-cols-6 lg:grid-cols-12 gap-1.5 mt-0.5">
							{SWATCHES.map((sw) => (
								<Button
									key={sw}
									style={{ background: sw }}
									aria-label={sw}
									onClick={() => applySwatchHex(sw)}
								/>
							))}
						</div>
					</div>

					<div className="flex flex-col gap-4">
						<div
							className="relative rounded-xl border border-border overflow-hidden h-32 flex items-end p-4"
							style={{ background: previewRgb }}
						>
							<div
								className="flex flex-col gap-0.5 px-3 py-2 rounded-lg"
								style={{
									background: "rgba(0,0,0,0.55)",
									backdropFilter: "blur(6px)",
								}}
							>
								<span className="font-mono text-[17px] font-semibold tracking-wide text-white leading-none">
									{hex}
								</span>
								<span className="font-mono text-xs text-white/78">
									{toCssRgb({ r, g, b })}
								</span>
							</div>
						</div>

						<div className="flex flex-col gap-2">
							<Label>Modelo de cor</Label>
							<OptionSwitch
								options={INPUT_MODELS.map((m) => ({ label: m, value: m }))}
								value={model}
								onChange={(v) => setModel(v as InputModel)}
								fullWidth
							/>
						</div>

						<div className="flex flex-col gap-2">
							<Label>Valor de referência</Label>
							<div className="flex items-stretch border border-border rounded-md overflow-hidden transition-all duration-150 focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-600/20">
								<span className="inline-flex items-center px-3 bg-muted border-r border-border font-mono text-xs font-semibold tracking-widest text-muted-foreground lowercase">
									{model === "HEX" ? "#" : model.toLowerCase()}
								</span>
								<Input
									className="flex-1 border-0 rounded-none outline-none px-3 py-2.5 font-mono text-sm min-w-0"
									value={draft}
									spellCheck={false}
									autoComplete="off"
									onChange={(e) => {
										setDraft(e.target.value);
										commitDraft(e.target.value);
									}}
									onFocus={() => setDraftFocused(true)}
									onBlur={(e) => {
										setDraftFocused(false);
										setDraft(formatForModel(model, r, g, b));
										commitDraft(e.target.value);
									}}
									onKeyDown={(e) => {
										if (e.key === "Enter") {
											commitDraft((e.target as HTMLInputElement).value);
											(e.target as HTMLInputElement).blur();
										}
									}}
								/>
							</div>
							<p className="text-xs text-muted-foreground m-0">
								{MODEL_HINTS[model]}
							</p>
						</div>
					</div>
				</div>
			</section>

			<section className="bg-card border border-border rounded-md overflow-hidden">
				<div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
					<span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-muted-foreground">
						Saída — todos os formatos
					</span>
					<div className="hidden sm:flex gap-2 font-mono text-xs">
						<span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-muted text-foreground">
							<b className="font-sans font-semibold text-[10px] tracking-widest text-muted-foreground">
								HEX
							</b>
							{hex}
						</span>
						<span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-muted text-foreground">
							<b className="font-sans font-semibold text-[10px] tracking-widest text-muted-foreground">
								RGB
							</b>
							{toRgbString({ r, g, b })}
						</span>
					</div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border">
					<FormatRow label="HEX" value={hex} />
					<FormatRow label="RGB" value={toRgbString({ r, g, b })} />
					<FormatRow label="HSL" value={toHslString(hsl)} />
					<FormatRow label="HSV" value={toHsvString(hsvRounded)} />
					<FormatRow label="HWB" value={toHwbString(hwb)} />
					<FormatRow label="CMYK" value={toCmykString(cmyk)} />
					<FormatRow label="LAB" value={toLabString(lab)} />
					<FormatRow label="LCH" value={toLchString(lch)} />
					<FormatRow label="OKLAB" value={toOklabString(oklab)} />
					<FormatRow label="OKLCH" value={toOklchString(oklch)} />
					<FormatRow label="XYZ" value={toXyzString(xyz)} />
				</div>

				<div className="border-t border-border bg-muted/30">
					<div className="px-5 py-3 border-b border-border">
						<span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-muted-foreground">
							Para colar no CSS
						</span>
					</div>
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border">
						<FormatRow label="color:" value={hex} cssLabel />
						<FormatRow label="rgb()" value={toCssRgb({ r, g, b })} cssLabel />
						<FormatRow label="hsl()" value={toCssHsl(hsl)} cssLabel />
						<FormatRow label="hwb()" value={toCssHwb(hwb)} cssLabel />
						<FormatRow label="lab()" value={toCssLab(lab)} cssLabel />
						<FormatRow label="lch()" value={toCssLch(lch)} cssLabel />
						<FormatRow label="oklab()" value={toCssOklab(oklab)} cssLabel />
						<FormatRow label="oklch()" value={toCssOklch(oklch)} cssLabel />
					</div>
				</div>
			</section>
		</div>
	);
}
