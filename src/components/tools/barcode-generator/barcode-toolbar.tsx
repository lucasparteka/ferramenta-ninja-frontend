"use client";

import {
	Check,
	Copy,
	Download,
	RefreshCw,
	SlidersHorizontal,
	Trash2,
} from "lucide-react";
import { useCallback, useState } from "react";
import { SwitchRow } from "@/components/shared/switch-row";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/select-native";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import type { BarcodeFormat, BarcodeFormatInfo } from "./use-barcode-generator";

const BARCODE_COLORS = ["#0f0f12", "#1d4ed8", "#dc2626", "#059669", "#7c3aed"];

type BarcodeToolbarProps = {
	format: BarcodeFormat;
	height: number;
	displayValue: boolean;
	quietZone: boolean;
	transparentBg: boolean;
	highRes: boolean;
	barColor: string;
	generated: boolean;
	FORMATS: BarcodeFormatInfo[];
	onFormatChange: (format: BarcodeFormat) => void;
	onHeightChange: (height: number) => void;
	onDisplayValueChange: (v: boolean) => void;
	onQuietZoneChange: (v: boolean) => void;
	onTransparentBgChange: (v: boolean) => void;
	onHighResChange: (v: boolean) => void;
	onBarColorChange: (color: string) => void;
	onClear: () => void;
	onCopySvg: () => void;
	onDownloadSvg: () => void;
	onDownloadPng: () => void;
	onGenerate: () => void;
};

function CopySvgButton({
	onCopy,
	disabled,
}: {
	onCopy: () => void;
	disabled: boolean;
}) {
	const [copied, setCopied] = useState(false);

	const handleClick = useCallback(() => {
		onCopy();
		setCopied(true);
		setTimeout(() => setCopied(false), 3000);
	}, [onCopy]);

	return (
		<Button
			variant="ghost"
			size="icon-sm"
			onClick={handleClick}
			disabled={disabled}
			aria-label="Copiar SVG"
			title="Copiar SVG"
		>
			{copied ? (
				<Check className="h-3.5 w-3.5 text-success" />
			) : (
				<Copy className="h-3.5 w-3.5" />
			)}
		</Button>
	);
}

export function BarcodeToolbar({
	format,
	height,
	displayValue,
	quietZone,
	transparentBg,
	highRes,
	barColor,
	generated,
	FORMATS,
	onFormatChange,
	onHeightChange,
	onDisplayValueChange,
	onQuietZoneChange,
	onTransparentBgChange,
	onHighResChange,
	onBarColorChange,
	onClear,
	onCopySvg,
	onDownloadSvg,
	onDownloadPng,
	onGenerate,
}: BarcodeToolbarProps) {
	return (
		<>
			{/* Mobile toolbar */}
			<div className="flex items-center gap-2 rounded-[10px] border border-border bg-card px-3 py-2.5 md:hidden">
				<span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
					Opções
				</span>
				<div className="flex-1" />
				<Sheet>
					<SheetTrigger
						render={
							<Button variant="ghost" size="icon-sm" aria-label="Opções">
								<SlidersHorizontal className="h-3.5 w-3.5" />
							</Button>
						}
					/>
					<SheetContent side="bottom">
						<SheetHeader>
							<SheetTitle>Opções</SheetTitle>
						</SheetHeader>
						<div className="space-y-5 px-4 pb-6">
							<div className="space-y-1.5">
								<p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
									Formato
								</p>
								<NativeSelect
									value={format}
									onChange={(e) =>
										onFormatChange(e.target.value as BarcodeFormat)
									}
								>
									{FORMATS.map((f) => (
										<option key={f.value} value={f.value}>
											{f.label}
										</option>
									))}
								</NativeSelect>
							</div>
							<div className="space-y-1.5">
								<p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
									Altura
								</p>
								<div className="flex items-center gap-2">
									<button
										type="button"
										onClick={() => onHeightChange(Math.max(40, height - 10))}
										disabled={height <= 40}
										className="inline-flex items-center justify-center h-7 w-7 rounded-md border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground transition-colors disabled:opacity-40"
									>
										−
									</button>
									<input
										type="text"
										inputMode="numeric"
										value={height}
										onChange={(e) => {
											const n = Number.parseInt(e.target.value, 10);
											if (!Number.isNaN(n) && n >= 40 && n <= 300) {
												onHeightChange(n);
											}
										}}
										className="w-14 bg-transparent text-center font-mono text-xs tabular-nums text-foreground focus:outline-none border border-border rounded-md h-7"
									/>
									<button
										type="button"
										onClick={() => onHeightChange(Math.min(300, height + 10))}
										disabled={height >= 300}
										className="inline-flex items-center justify-center h-7 w-7 rounded-md border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground transition-colors disabled:opacity-40"
									>
										+
									</button>
								</div>
							</div>
							<div className="space-y-1">
								<p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
									Opções
								</p>
								<SwitchRow
									label="Mostrar texto"
									checked={displayValue}
									onChange={onDisplayValueChange}
								/>
								<SwitchRow
									label="Quiet zone"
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
									checked={highRes}
									onChange={onHighResChange}
								/>
							</div>
							<div className="space-y-1.5">
								<p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
									Cor das barras
								</p>
								<div className="flex flex-wrap items-center gap-2">
									{BARCODE_COLORS.map((c) => (
										<button
											key={c}
											type="button"
											onClick={() => onBarColorChange(c)}
											className="h-7 w-7 rounded-md border-2 border-transparent hover:border-border"
											style={{ backgroundColor: c }}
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
							<div className="flex items-center gap-2 border-t border-border pt-4">
								<CopySvgButton onCopy={onCopySvg} disabled={!generated} />
								<Button
									variant="ghost"
									size="icon-sm"
									onClick={onClear}
									aria-label="Limpar"
								>
									<Trash2 className="h-3.5 w-3.5" />
								</Button>
							</div>
						</div>
					</SheetContent>
				</Sheet>
				<Button size="sm" onClick={onGenerate}>
					<RefreshCw className="mr-1.5 h-3 w-3" />
					Gerar
				</Button>
			</div>

			{/* Desktop toolbar — apenas ações */}
			<div className="hidden items-center gap-2 rounded-[10px] border border-border bg-card px-3 py-2.5 md:flex">
				<div className="flex-1" />
				<Button
					variant="ghost"
					size="icon-sm"
					onClick={onClear}
					aria-label="Limpar"
				>
					<Trash2 className="h-3.5 w-3.5" />
				</Button>
				<CopySvgButton onCopy={onCopySvg} disabled={!generated} />
				<Button
					variant="outline"
					size="sm"
					onClick={onDownloadSvg}
					disabled={!generated}
					className="gap-1.5"
				>
					<Download className="h-3.5 w-3.5" />
					SVG
				</Button>
				<Button
					variant="outline"
					size="sm"
					onClick={onDownloadPng}
					disabled={!generated}
					className="gap-1.5"
				>
					<Download className="h-3.5 w-3.5" />
					PNG
				</Button>
				<Button size="sm" onClick={onGenerate}>
					<RefreshCw className="mr-1.5 h-3 w-3" />
					Gerar
				</Button>
			</div>
		</>
	);
}
