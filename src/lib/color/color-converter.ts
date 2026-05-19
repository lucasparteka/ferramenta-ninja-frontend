import {
	type HSL,
	type RGB,
	hexToRgb,
	rgbToHex,
	rgbToHsl,
	hslToRgb,
} from "./palette";

export type { HSL, RGB };
export { hexToRgb, rgbToHex, rgbToHsl, hslToRgb };

export type HSV = { h: number; s: number; v: number };
export type CMYK = { c: number; m: number; y: number; k: number };
export type HWB = { h: number; w: number; b: number };
export type XYZ = { x: number; y: number; z: number };
export type LAB = { l: number; a: number; b: number };
export type LCH = { l: number; c: number; h: number };
export type OKLAB = { L: number; a: number; b: number };
export type OKLCH = { L: number; c: number; h: number };

// Raw HSV (floats: h 0-360, s 0-1, v 0-1) — used by the visual picker
export type RawHSV = { h: number; s: number; v: number };

function clampN(v: number, lo: number, hi: number) {
	return Math.max(lo, Math.min(hi, v));
}
function roundTo(v: number, p = 0) {
	const m = Math.pow(10, p);
	return Math.round(v * m) / m;
}

// ---- Raw HSV <-> RGB (floats) ----
export function rawHsvToRgb(h: number, s: number, v: number): RGB {
	h = ((h % 360) + 360) % 360;
	const c = v * s;
	const hh = h / 60;
	const x = c * (1 - Math.abs((hh % 2) - 1));
	let r = 0,
		g = 0,
		b = 0;
	if (hh < 1) {
		r = c;
		g = x;
	} else if (hh < 2) {
		r = x;
		g = c;
	} else if (hh < 3) {
		g = c;
		b = x;
	} else if (hh < 4) {
		g = x;
		b = c;
	} else if (hh < 5) {
		r = x;
		b = c;
	} else {
		r = c;
		b = x;
	}
	const m = v - c;
	return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 };
}

export function rgbToRawHsv(r: number, g: number, b: number): RawHSV {
	const rn = r / 255,
		gn = g / 255,
		bn = b / 255;
	const max = Math.max(rn, gn, bn),
		min = Math.min(rn, gn, bn);
	const d = max - min;
	let h = 0;
	if (d !== 0) {
		if (max === rn) h = ((gn - bn) / d) % 6;
		else if (max === gn) h = (bn - rn) / d + 2;
		else h = (rn - gn) / d + 4;
		h *= 60;
		if (h < 0) h += 360;
	}
	return { h, s: max === 0 ? 0 : d / max, v: max };
}

// ---- Existing rounded converters ----
export function rgbToHsv({ r, g, b }: RGB): HSV {
	const raw = rgbToRawHsv(r, g, b);
	return {
		h: Math.round(raw.h),
		s: Math.round(raw.s * 100),
		v: Math.round(raw.v * 100),
	};
}

export function hsvToRgb({ h, s, v }: HSV): RGB {
	const { r, g, b } = rawHsvToRgb(h, s / 100, v / 100);
	return { r: Math.round(r), g: Math.round(g), b: Math.round(b) };
}

export function rgbToCmyk({ r, g, b }: RGB): CMYK {
	const rn = r / 255,
		gn = g / 255,
		bn = b / 255;
	const k = 1 - Math.max(rn, gn, bn);
	if (k === 1) return { c: 0, m: 0, y: 0, k: 100 };
	const denom = 1 - k;
	return {
		c: Math.round(((1 - rn - k) / denom) * 100),
		m: Math.round(((1 - gn - k) / denom) * 100),
		y: Math.round(((1 - bn - k) / denom) * 100),
		k: Math.round(k * 100),
	};
}

export function cmykToRgb({ c, m, y, k }: CMYK): RGB {
	return {
		r: Math.round(255 * (1 - c / 100) * (1 - k / 100)),
		g: Math.round(255 * (1 - m / 100) * (1 - k / 100)),
		b: Math.round(255 * (1 - y / 100) * (1 - k / 100)),
	};
}

// ---- HWB ----
export function rgbToHwb(r: number, g: number, b: number): HWB {
	const { h } = rgbToHsl({ r, g, b });
	return {
		h,
		w: roundTo((Math.min(r, g, b) / 255) * 100, 1),
		b: roundTo((1 - Math.max(r, g, b) / 255) * 100, 1),
	};
}

// ---- Linear sRGB ----
function srgbLinear(c: number) {
	c /= 255;
	return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

// ---- XYZ D65 ----
export function rgbToXyz(r: number, g: number, b: number): XYZ {
	const lr = srgbLinear(r),
		lg = srgbLinear(g),
		lb = srgbLinear(b);
	return {
		x: roundTo((lr * 0.4124564 + lg * 0.3575761 + lb * 0.1804375) * 100, 2),
		y: roundTo((lr * 0.2126729 + lg * 0.7151522 + lb * 0.072175) * 100, 2),
		z: roundTo((lr * 0.0193339 + lg * 0.119192 + lb * 0.9503041) * 100, 2),
	};
}

// ---- CIE Lab D65 ----
const Xn = 95.0489,
	Yn = 100,
	Zn = 108.884;
function fLab(t: number) {
	const d = 6 / 29;
	return t > d * d * d ? Math.cbrt(t) : t / (3 * d * d) + 4 / 29;
}
export function rgbToLab(r: number, g: number, b: number): LAB {
	const { x, y, z } = rgbToXyz(r, g, b);
	const fy = fLab(y / Yn);
	return {
		l: roundTo(116 * fy - 16, 1),
		a: roundTo(500 * (fLab(x / Xn) - fy), 1),
		b: roundTo(200 * (fy - fLab(z / Zn)), 1),
	};
}

// ---- LCH ----
export function rgbToLch(r: number, g: number, b: number): LCH {
	const { l, a, b: bb } = rgbToLab(r, g, b);
	const c = Math.sqrt(a * a + bb * bb);
	let h = (Math.atan2(bb, a) * 180) / Math.PI;
	if (h < 0) h += 360;
	return { l: roundTo(l, 1), c: roundTo(c, 1), h: roundTo(h, 1) };
}

// ---- OKLab ----
export function rgbToOklab(r: number, g: number, b: number): OKLAB {
	const lr = srgbLinear(r),
		lg = srgbLinear(g),
		lb = srgbLinear(b);
	const l = Math.cbrt(
		0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb,
	);
	const m = Math.cbrt(
		0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb,
	);
	const s = Math.cbrt(
		0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb,
	);
	return {
		L: roundTo(
			(0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s) * 100,
			1,
		),
		a: roundTo(1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 3),
		b: roundTo(0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s, 3),
	};
}

// ---- OKLCH ----
export function rgbToOklch(r: number, g: number, b: number): OKLCH {
	const { L, a, b: bb } = rgbToOklab(r, g, b);
	const Lraw = L / 100;
	const c = Math.sqrt(a * a + bb * bb);
	let h = (Math.atan2(bb, a) * 180) / Math.PI;
	if (h < 0) h += 360;
	return { L: roundTo(Lraw * 100, 1), c: roundTo(c, 3), h: roundTo(h, 1) };
}

// ---- Formatters ----
export function toHexString(hex: string): string {
	return hex.toUpperCase();
}
export function toRgbString({ r, g, b }: RGB): string {
	return `${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}`;
}
export function toHslString({ h, s, l }: HSL): string {
	return `${h}°, ${s}%, ${l}%`;
}
export function toHsvString({ h, s, v }: HSV): string {
	return `${h}°, ${s}%, ${v}%`;
}
export function toCmykString({ c, m, y, k }: CMYK): string {
	return `${c}%, ${m}%, ${y}%, ${k}%`;
}
export function toHwbString(hwb: HWB): string {
	return `${hwb.h}°, ${hwb.w}%, ${hwb.b}%`;
}
export function toXyzString({ x, y, z }: XYZ): string {
	return `${x}, ${y}, ${z}`;
}
export function toLabString({ l, a, b }: LAB): string {
	return `${l}, ${a}, ${b}`;
}
export function toLchString({ l, c, h }: LCH): string {
	return `${l}, ${c}, ${h}°`;
}
export function toOklabString({ L, a, b }: OKLAB): string {
	return `${L}%, ${a}, ${b}`;
}
export function toOklchString({ L, c, h }: OKLCH): string {
	return `${L}%, ${c}, ${h}°`;
}
export function toCssRgb({ r, g, b }: RGB): string {
	return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
}
export function toCssHsl({ h, s, l }: HSL): string {
	return `hsl(${h}deg ${s}% ${l}%)`;
}
export function toCssHwb(hwb: HWB): string {
	return `hwb(${hwb.h} ${hwb.w}% ${hwb.b}%)`;
}
export function toCssLab({ l, a, b }: LAB): string {
	return `lab(${l}% ${a} ${b})`;
}
export function toCssLch({ l, c, h }: LCH): string {
	return `lch(${l}% ${c} ${h})`;
}
export function toCssOklab({ L, a, b }: OKLAB): string {
	return `oklab(${L}% ${a} ${b})`;
}
export function toCssOklch({ L, c, h }: OKLCH): string {
	return `oklch(${L}% ${c} ${h})`;
}

// ---- Input parser ----
export type InputModel = "HEX" | "RGB" | "HSL" | "HSV" | "CMYK";

function parseNums(s: string): number[] {
	return (s.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
}

export function parseColorInput(model: InputModel, raw: string): RGB | null {
	const s = raw.trim();
	if (!s) return null;
	try {
		if (model === "HEX") {
			let h = s.replace(/^#/, "");
			if (h.length === 3)
				h = h
					.split("")
					.map((c) => c + c)
					.join("");
			if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
			return {
				r: parseInt(h.slice(0, 2), 16),
				g: parseInt(h.slice(2, 4), 16),
				b: parseInt(h.slice(4, 6), 16),
			};
		}
		if (model === "RGB") {
			const [r, g, b] = parseNums(s);
			if (r == null || g == null || b == null) return null;
			return {
				r: clampN(r, 0, 255),
				g: clampN(g, 0, 255),
				b: clampN(b, 0, 255),
			};
		}
		if (model === "HSL") {
			const [h, sat, l] = parseNums(s);
			if (h == null || sat == null || l == null) return null;
			const rgb = hslToRgb({ h, s: sat, l });
			return {
				r: Math.round(rgb.r),
				g: Math.round(rgb.g),
				b: Math.round(rgb.b),
			};
		}
		if (model === "HSV") {
			const [h, sat, v] = parseNums(s);
			if (h == null || sat == null || v == null) return null;
			return hsvToRgb({ h, s: sat, v });
		}
		if (model === "CMYK") {
			const [c, m, y, k] = parseNums(s);
			if (c == null || m == null || y == null || k == null) return null;
			return cmykToRgb({ c, m, y, k });
		}
	} catch {
		return null;
	}
	return null;
}

export function formatForModel(
	model: InputModel,
	r: number,
	g: number,
	b: number,
): string {
	const rgb = { r: Math.round(r), g: Math.round(g), b: Math.round(b) };
	if (model === "HEX") return rgbToHex(rgb).toUpperCase();
	if (model === "RGB") return toRgbString(rgb);
	if (model === "HSL") return toHslString(rgbToHsl(rgb));
	if (model === "HSV") return toHsvString(rgbToHsv(rgb));
	if (model === "CMYK") return toCmykString(rgbToCmyk(rgb));
	return "";
}
