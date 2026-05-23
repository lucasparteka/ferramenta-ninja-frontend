"use client";

import { Check, Hash } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/select-native";
import { NumberStepper } from "@/components/shared/number-stepper";
import { SwitchRow } from "@/components/shared/switch-row";
import type {
	BarcodeFormat,
	BarcodeFormatInfo,
	ValidationInfo,
} from "./use-barcode-generator";

const BARCODE_COLORS = ["#0f0f12", "#1d4ed8", "#dc2626", "#059669", "#7c3aed"];

type BarcodeOptionsPanelProps = {
	format: BarcodeFormat;
	value: string;
	displayValue: boolean;
	height: number;
	quietZone: boolean;
	transparentBg: boolean;
	highRes: boolean;
	barColor: string;
	validationInfo: ValidationInfo;
	currentFormat: BarcodeFormatInfo | undefined;
	FORMATS: BarcodeFormatInfo[];
	onFormatChange: (format: BarcodeFormat) => void;
	onValueChange: (value: string) => void;
	onHeightChange: (height: number) => void;
	onDisplayValueChange: (v: boolean) => void;
	onQuietZoneChange: (v: boolean) => void;
	onTransparentBgChange: (v: boolean) => void;
	onHighResChange: (v: boolean) => void;
	onBarColorChange: (color: string) => void;
};

export function BarcodeOptionsPanel({
	format,
	value,
	displayValue,
	height,
	quietZone,
	transparentBg,
	highRes,
	barColor,
	validationInfo,
	currentFormat,
	FORMATS,
	onFormatChange,
	onValueChange,
	onHeightChange,
	onDisplayValueChange,
	onQuietZoneChange,
	onTransparentBgChange,
	onHighResChange,
	onBarColorChange,
}: BarcodeOptionsPanelProps) {
	return (
		<div className="flex flex-col gap-4 rounded-[10px] border border-border bg-card p-4 md:p-5">
			{/* Conteúdo */}
			<div className="space-y-1.5">
				<Label
					htmlFor="bc-value"
					className="text-xs font-medium text-foreground"
				>
					Conteúdo
				</Label>
				<div className="relative">
					<Input
						id="bc-value"
						type="text"
						placeholder="Digite o valor..."
						value={value}
						onChange={(e) => onValueChange(e.target.value)}
						onKeyDown={(e) => {
							if (e.key === "Enter") {
								// Deixar o pai gerenciar o Enter via onKeyDown do input
								// O botão Gerar pode ser acionado separadamente
							}
						}}
						className="pr-28 font-mono"
					/>
					<div className="pointer-events-none absolute inset-y-0 right-2 flex items-center gap-1.5">
						{value.trim() && (
							<span
								className={cn(
									"inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
									validationInfo.valid
										? "bg-success/10 text-success"
										: "bg-destructive/10 text-destructive",
								)}
							>
								{validationInfo.valid && <Check className="h-3 w-3" />}
								{validationInfo.message}
							</span>
						)}
						{!value.trim() && (
							<Hash className="h-3.5 w-3.5 text-muted-foreground/50" />
						)}
					</div>
				</div>
				{currentFormat && (
					<p className="text-[11px] text-muted-foreground">
						{currentFormat.hint}
					</p>
				)}
			</div>

			{/* Formato + Altura */}
			<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
				<div className="space-y-1.5">
					<Label
						htmlFor="bc-format"
						className="text-xs font-medium text-foreground"
					>
						Formato
					</Label>
					<NativeSelect
						id="bc-format"
						value={format}
						onChange={(e) => onFormatChange(e.target.value as BarcodeFormat)}
					>
						{FORMATS.map((f) => (
							<option key={f.value} value={f.value}>
								{f.label}
							</option>
						))}
					</NativeSelect>
				</div>
				<div className="space-y-1.5">
					<Label className="text-xs font-medium text-foreground">Altura</Label>
					<div className="flex h-9 items-center">
						<NumberStepper
							value={height}
							onChange={onHeightChange}
							min={40}
							max={300}
							step={10}
						/>
					</div>
				</div>
			</div>

			{/* Opções toggles */}
			<div className="space-y-1">
				<p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
					Opções
				</p>
				<SwitchRow
					label="Mostrar texto"
					checked={displayValue}
					onChange={onDisplayValueChange}
				/>
				<SwitchRow
					label="Quiet zone"
					hint="Margem em volta do código"
					checked={quietZone}
					onChange={onQuietZoneChange}
				/>
				<SwitchRow
					label="Fundo transparente"
					checked={transparentBg}
					onChange={onTransparentBgChange}
				/>
				<SwitchRow
					label="Alta resolução"
					hint="Renderiza em 2× para exportação PNG"
					checked={highRes}
					onChange={onHighResChange}
				/>
			</div>

			{/* Cor das barras */}
			<div className="space-y-1.5">
				<p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
					Cor das barras
				</p>
				<div className="flex flex-wrap items-center gap-2">
					{BARCODE_COLORS.map((c) => (
						<button
							key={c}
							type="button"
							onClick={() => onBarColorChange(c)}
							className={cn(
								"h-7 w-7 rounded-md border-2 transition-colors",
								barColor === c
									? "border-foreground"
									: "border-transparent hover:border-border",
							)}
							style={{ backgroundColor: c }}
							aria-label={`Cor ${c}`}
						/>
					))}
					<input
						type="color"
						value={barColor}
						onChange={(e) => onBarColorChange(e.target.value)}
						className="h-7 w-7 cursor-pointer rounded-md border border-border bg-transparent p-0.5"
					/>
				</div>
			</div>
		</div>
	);
}
