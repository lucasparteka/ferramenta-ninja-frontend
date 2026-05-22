"use client";

import JsBarcode from "jsbarcode";
import { Barcode, Download, RefreshCw } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/select-native";
import { cn } from "@/lib/utils";

type BarcodeFormat = "EAN13" | "UPC" | "EAN8" | "CODE128" | "CODE39" | "ITF14";

const FORMATS: { value: BarcodeFormat; label: string; hint: string }[] = [
	{
		value: "EAN13",
		label: "EAN-13",
		hint: "Digite 12 dígitos. O 13º (verificador) é calculado automaticamente.",
	},
	{
		value: "UPC",
		label: "UPC-A",
		hint: "Digite 11 dígitos. O 12º (verificador) é calculado automaticamente.",
	},
	{
		value: "EAN8",
		label: "EAN-8",
		hint: "Digite 7 dígitos. O 8º (verificador) é calculado automaticamente.",
	},
	{
		value: "CODE128",
		label: "CODE 128",
		hint: "Digite qualquer combinação de letras, números e símbolos ASCII.",
	},
	{
		value: "CODE39",
		label: "CODE 39",
		hint: "Use letras maiúsculas (A–Z), dígitos (0–9) e os símbolos: - . $ / + % e espaço.",
	},
	{
		value: "ITF14",
		label: "ITF-14",
		hint: "Digite 13 dígitos. O 14º (verificador) é calculado automaticamente.",
	},
];

const FORMAT_STATS: Record<BarcodeFormat, { tipo: string; tamanho: string }> = {
	EAN13: { tipo: "Numérico", tamanho: "13 dígitos" },
	UPC: { tipo: "Numérico", tamanho: "12 dígitos" },
	EAN8: { tipo: "Numérico", tamanho: "8 dígitos" },
	CODE128: { tipo: "Alfanumérico", tamanho: "Variável" },
	CODE39: { tipo: "Alfanumérico", tamanho: "Variável" },
	ITF14: { tipo: "Numérico", tamanho: "14 dígitos" },
};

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
				"flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors",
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

export function BarcodeGenerator() {
	const [format, setFormat] = useState<BarcodeFormat>("EAN13");
	const [value, setValue] = useState("");
	const [displayValue, setDisplayValue] = useState(true);
	const [generated, setGenerated] = useState(false);
	const [error, setError] = useState("");
	const svgRef = useRef<SVGSVGElement>(null);

	const currentFormat = FORMATS.find((f) => f.value === format);
	const stats = FORMAT_STATS[format];

	function handleGenerate() {
		setError("");
		if (!value.trim()) {
			setError("Digite o valor a ser codificado.");
			return;
		}
		try {
			JsBarcode(svgRef.current, value.trim(), {
				format,
				height: 80,
				displayValue,
				margin: 12,
				lineColor: "#000000",
				background: "#ffffff",
			});
			setGenerated(true);
		} catch (e) {
			setGenerated(false);
			setError(
				e instanceof Error
					? e.message
					: "Valor inválido para o formato selecionado.",
			);
		}
	}

	function handleDownload() {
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

	function handleFormatChange(newFormat: BarcodeFormat) {
		setFormat(newFormat);
		setGenerated(false);
		setError("");
	}

	function handleValueChange(newValue: string) {
		setValue(newValue);
		setGenerated(false);
		setError("");
	}

	function handleDisplayToggle() {
		setDisplayValue((v) => !v);
		setGenerated(false);
	}

	return (
		<div className="mx-auto flex w-full max-w-230 flex-col gap-4">
			{/* [1] Hero card */}
			<div className="rounded-xl border border-border bg-card px-5 py-5 shadow-[0_10px_30px_-16px_rgba(15,15,18,0.16)]">
				<div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-5">
					<div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary md:flex">
						<Barcode className="h-5 w-5" strokeWidth={1.75} />
					</div>

					<div className="min-w-0 flex-1">
						<div
							className="flex min-h-24 items-center justify-center"
							aria-live="polite"
						>
							{generated ? (
								<div className="flex flex-col items-center gap-3 w-full">
									<svg
										ref={svgRef}
										className="max-w-full"
										style={{ maxWidth: "100%", height: "auto" }}
									/>
								</div>
							) : (
								<div className="flex flex-col items-center gap-2 w-full">
									<div className="flex h-24 w-full items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 text-sm text-muted-foreground">
										Configure e clique em Gerar
									</div>
								</div>
							)}
						</div>
					</div>

					<div className="flex justify-center items-center gap-2 max-md:mt-2">
						<Button
							variant={generated ? "ghost" : "default"}
							size={generated ? "icon-sm" : "sm"}
							onClick={handleGenerate}
							aria-label="Gerar código de barras"
						>
							<RefreshCw className="h-3.5 w-3.5" />
							{!generated && "Gerar"}
						</Button>
						{generated && (
							<Button
								variant="outline"
								size="sm"
								onClick={handleDownload}
								className="gap-1.5"
							>
								<Download className="h-3.5 w-3.5" />
								Baixar SVG
							</Button>
						)}
					</div>
				</div>
			</div>

			{/* [2] Options row */}
			<div className="flex flex-col items-center gap-4 md:justify-center">
				<div className="flex flex-col items-center gap-2 w-full max-w-xs">
					<div className="flex items-center gap-2 w-full">
						<span className="text-xs text-muted-foreground shrink-0">
							Formato
						</span>
						<NativeSelect
							value={format}
							onChange={(e) =>
								handleFormatChange(e.target.value as BarcodeFormat)
							}
							className="text-foreground flex-1"
						>
							{FORMATS.map((f) => (
								<option key={f.value} value={f.value}>
									{f.label}
								</option>
							))}
						</NativeSelect>
					</div>
					<p className="text-xs text-muted-foreground text-center">
						{currentFormat?.hint || ""}
					</p>
				</div>

				<div className="flex gap-2">
					<ToggleChip
						label="Exibir texto"
						active={displayValue}
						onClick={handleDisplayToggle}
					/>
					<ToggleChip
						label="Ocultar texto"
						active={!displayValue}
						onClick={handleDisplayToggle}
					/>
				</div>
			</div>

			{/* [3] Input card */}
			<div className="rounded-lg border border-border bg-card px-5 py-4">
				<div className="flex flex-col gap-3">
					<div className="flex items-center gap-3">
						<label
							htmlFor="bc-value"
							className="text-xs font-medium text-foreground shrink-0"
						>
							Valor
						</label>
						<Input
							id="bc-value"
							type="text"
							placeholder="Digite o valor..."
							value={value}
							onChange={(e) => handleValueChange(e.target.value)}
							onKeyDown={(e) => {
								if (e.key === "Enter") handleGenerate();
							}}
							className="font-mono"
						/>
					</div>
					{error && <p className="text-xs text-destructive">{error}</p>}
				</div>
			</div>

			{/* [4] Stats row */}
			<div className="grid grid-cols-2 overflow-hidden rounded-lg border border-border divide-x divide-y divide-border md:grid-cols-4 md:divide-y-0">
				{[
					["Formato", currentFormat?.label ?? ""],
					["Tipo", stats.tipo],
					["Tamanho", stats.tamanho],
					["Download", "SVG vetorial"],
				].map(([label, value]) => (
					<div key={label} className="bg-card px-4 py-3">
						<div className="text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
							{label}
						</div>
						<div className="mt-1 text-base font-bold text-foreground">
							{value}
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
