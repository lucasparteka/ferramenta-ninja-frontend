"use client";

import JsBarcode from "jsbarcode";
import { useEffect, useRef, useState } from "react";

export type BarcodeFormat =
	| "EAN13"
	| "UPC"
	| "EAN8"
	| "CODE128"
	| "CODE39"
	| "ITF14";

export type BarcodeFormatInfo = {
	value: BarcodeFormat;
	label: string;
	group: "1D" | "2D";
	sample: string;
	hint: string;
};

export const BARCODE_FORMATS: BarcodeFormatInfo[] = [
	{
		value: "EAN13",
		label: "EAN-13",
		group: "1D",
		sample: "7891234567895",
		hint: "Digite 12 dígitos. O 13º (verificador) é calculado automaticamente.",
	},
	{
		value: "UPC",
		label: "UPC-A",
		group: "1D",
		sample: "012345678905",
		hint: "Digite 11 dígitos. O 12º (verificador) é calculado automaticamente.",
	},
	{
		value: "EAN8",
		label: "EAN-8",
		group: "1D",
		sample: "12345670",
		hint: "Digite 7 dígitos. O 8º (verificador) é calculado automaticamente.",
	},
	{
		value: "CODE128",
		label: "CODE 128",
		group: "1D",
		sample: "INV-2025-0042",
		hint: "Digite qualquer combinação de letras, números e símbolos ASCII.",
	},
	{
		value: "CODE39",
		label: "CODE 39",
		group: "1D",
		sample: "ASSET-7842",
		hint: "Use letras maiúsculas (A–Z), dígitos (0–9) e os símbolos: - . $ / + % e espaço.",
	},
	{
		value: "ITF14",
		label: "ITF-14",
		group: "1D",
		sample: "10012345678902",
		hint: "Digite 13 dígitos. O 14º (verificador) é calculado automaticamente.",
	},
];

export const BARCODE_STATS: Record<
	BarcodeFormat,
	{ tipo: string; tamanho: string }
> = {
	EAN13: { tipo: "Numérico", tamanho: "13 dígitos" },
	UPC: { tipo: "Numérico", tamanho: "12 dígitos" },
	EAN8: { tipo: "Numérico", tamanho: "8 dígitos" },
	CODE128: { tipo: "Alfanumérico", tamanho: "Variável" },
	CODE39: { tipo: "Alfanumérico", tamanho: "Variável" },
	ITF14: { tipo: "Numérico", tamanho: "14 dígitos" },
};

export const BARCODE_COLORS = [
	"#0f0f12",
	"#1d4ed8",
	"#dc2626",
	"#059669",
	"#7c3aed",
];

export type ValidationInfo = {
	valid: boolean;
	message: string;
};

function validateBarcode(format: BarcodeFormat, value: string): ValidationInfo {
	const trimmed = value.trim();
	if (!trimmed) {
		return { valid: false, message: "Digite o valor a ser codificado" };
	}

	switch (format) {
		case "EAN13": {
			const digits = trimmed.replace(/\D/g, "");
			if (digits.length >= 12 && digits.length <= 13) {
				return {
					valid: true,
					message: `${digits.length} de 13 dígitos · válido`,
				};
			}
			return {
				valid: false,
				message: `EAN-13 requer 12 ou 13 dígitos (${digits.length} digitados)`,
			};
		}
		case "UPC": {
			const digits = trimmed.replace(/\D/g, "");
			if (digits.length >= 11 && digits.length <= 12) {
				return {
					valid: true,
					message: `${digits.length} de 12 dígitos · válido`,
				};
			}
			return {
				valid: false,
				message: `UPC-A requer 11 ou 12 dígitos (${digits.length} digitados)`,
			};
		}
		case "EAN8": {
			const digits = trimmed.replace(/\D/g, "");
			if (digits.length >= 7 && digits.length <= 8) {
				return {
					valid: true,
					message: `${digits.length} de 8 dígitos · válido`,
				};
			}
			return {
				valid: false,
				message: `EAN-8 requer 7 ou 8 dígitos (${digits.length} digitados)`,
			};
		}
		case "ITF14": {
			const digits = trimmed.replace(/\D/g, "");
			if (digits.length >= 13 && digits.length <= 14) {
				return {
					valid: true,
					message: `${digits.length} de 14 dígitos · válido`,
				};
			}
			return {
				valid: false,
				message: `ITF-14 requer 13 ou 14 dígitos (${digits.length} digitados)`,
			};
		}
		case "CODE128":
			return {
				valid: trimmed.length > 0,
				message:
					trimmed.length > 0 ? "Alfanumérico · válido" : "Digite um valor",
			};
		case "CODE39": {
			const validCode39 = /^[A-Z0-9\-\.\$\/\+\% ]+$/;
			if (validCode39.test(trimmed)) {
				return {
					valid: true,
					message: `${trimmed.length} caracteres · válido`,
				};
			}
			return {
				valid: false,
				message: "CODE 39: letras maiúsculas, números e - . $ / + %",
			};
		}
		default:
			return { valid: false, message: "" };
	}
}

export function useBarcodeGenerator() {
	const [format, setFormat] = useState<BarcodeFormat>("EAN13");
	// Começa com sample do formato ativo e já gerado
	const [value, setValue] = useState("7891234567895");
	const [displayValue, setDisplayValue] = useState(true);
	const [height, setHeight] = useState(100);
	const [quietZone, setQuietZone] = useState(true);
	const [transparentBg, setTransparentBg] = useState(false);
	const [highRes, setHighRes] = useState(false);
	const [barColor, setBarColor] = useState("#0f0f12");
	const [generated, setGenerated] = useState(true);
	const [error, setError] = useState("");
	const svgRef = useRef<SVGSVGElement>(null);

	const currentFormat = BARCODE_FORMATS.find((f) => f.value === format);
	const stats = BARCODE_STATS[format];
	const validationInfo = validateBarcode(format, value);

	// Re-renderiza automaticamente sempre que as deps mudam e generated é true
	useEffect(() => {
		if (!generated) return;
		const el = svgRef.current;
		if (!el) return;
		if (!value.trim()) return;
		if (!validationInfo.valid) return;

		try {
			// Limpa o SVG anterior para evitar sobreposição
			el.innerHTML = "";
			const renderHeight = highRes ? height * 2 : height;
			const renderMargin = quietZone ? 12 : 0;
			JsBarcode(el, value.trim(), {
				format,
				height: renderHeight,
				displayValue,
				margin: renderMargin,
				lineColor: barColor,
				background: transparentBg ? "transparent" : "#ffffff",
			});
			// Limpa erro se re-renderizou com sucesso
			setError("");
		} catch (e) {
			setError(
				e instanceof Error
					? e.message
					: "Valor inválido para o formato selecionado.",
			);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [
		generated,
		value,
		format,
		height,
		displayValue,
		quietZone,
		transparentBg,
		barColor,
		highRes,
		validationInfo.valid,
	]);

	function handleGenerate() {
		setError("");
		if (!value.trim()) {
			setError("Digite o valor a ser codificado.");
			setGenerated(false);
			return;
		}
		if (!validationInfo.valid) {
			setError(validationInfo.message);
			setGenerated(false);
			return;
		}
		setGenerated(true);
	}

	function handleDownloadSvg() {
		const el = svgRef.current;
		if (!el) return;
		const xml = new XMLSerializer().serializeToString(el);
		const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `barcode-${value.trim()}.svg`;
		a.click();
		URL.revokeObjectURL(url);
	}

	function handleDownloadPng() {
		const el = svgRef.current;
		if (!el) return;
		const svgData = new XMLSerializer().serializeToString(el);
		const scale = highRes ? 3 : 2;
		const canvas = document.createElement("canvas");
		const rect = el.getBoundingClientRect();
		canvas.width = rect.width * scale;
		canvas.height = rect.height * scale;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		if (!transparentBg) {
			ctx.fillStyle = "#ffffff";
			ctx.fillRect(0, 0, canvas.width, canvas.height);
		}
		const img = new Image();
		img.onload = () => {
			ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
			canvas.toBlob((blob) => {
				if (!blob) return;
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = `barcode-${value.trim()}.png`;
				a.click();
				URL.revokeObjectURL(url);
			}, "image/png");
		};
		img.src =
			"data:image/svg+xml;base64," +
			btoa(unescape(encodeURIComponent(svgData)));
	}

	function handleCopySvg() {
		const el = svgRef.current;
		if (!el) return;
		const xml = new XMLSerializer().serializeToString(el);
		navigator.clipboard.writeText(xml);
	}

	function handleFormatChange(newFormat: BarcodeFormat) {
		const newFormatInfo = BARCODE_FORMATS.find((f) => f.value === newFormat);
		setFormat(newFormat);
		setValue(newFormatInfo?.sample ?? "");
		setGenerated(true);
		setError("");
	}

	function handleValueChange(newValue: string) {
		setValue(newValue);
		setError("");
		// Não seta generated = false aqui — o useEffect vai tentar
		// renderizar e se falhar captura o erro. Se o valor ficar inválido,
		// o erro aparece e o preview mostra placeholder via error state.
	}

	function handleHeightChange(newHeight: number) {
		setHeight(newHeight);
		// O useEffect reage à mudança de height
	}

	function handleDisplayValueChange(v: boolean) {
		setDisplayValue(v);
		// O useEffect reage à mudança
	}

	function handleQuietZoneChange(v: boolean) {
		setQuietZone(v);
		// O useEffect reage à mudança
	}

	function handleTransparentBgChange(v: boolean) {
		setTransparentBg(v);
		// O useEffect reage à mudança
	}

	function handleHighResChange(v: boolean) {
		setHighRes(v);
		// O useEffect reage à mudança
	}

	function handleBarColorChange(color: string) {
		setBarColor(color);
		// O useEffect reage à mudança
	}

	function handleClear() {
		setValue("");
		setGenerated(false);
		setError("");
	}

	return {
		format,
		value,
		displayValue,
		height,
		quietZone,
		transparentBg,
		highRes,
		barColor,
		generated,
		error,
		svgRef,
		currentFormat,
		stats,
		validationInfo,
		FORMATS: BARCODE_FORMATS,
		handleGenerate,
		handleDownloadSvg,
		handleDownloadPng,
		handleCopySvg,
		handleFormatChange,
		handleValueChange,
		handleHeightChange,
		handleDisplayValueChange,
		handleQuietZoneChange,
		handleTransparentBgChange,
		handleHighResChange,
		handleBarColorChange,
		handleClear,
	};
}
