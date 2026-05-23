"use client";

import JsBarcode from "jsbarcode";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import type { BarcodeFormat, BarcodeFormatInfo } from "./use-barcode-generator";

function FormatMiniPreview({
	format,
	value,
}: {
	format: BarcodeFormat;
	value: string;
}) {
	const svgRef = useRef<SVGSVGElement>(null);

	useEffect(() => {
		const el = svgRef.current;
		if (!el || !value.trim()) return;
		try {
			JsBarcode(el, value.trim(), {
				format,
				height: 30,
				displayValue: false,
				margin: 4,
				fontSize: 10,
				lineColor: "#0f0f12",
				background: "#ffffff",
			});
		} catch {
			// Silenciar erro em mini preview
		}
	}, [format, value]);

	return (
		<svg ref={svgRef} className="h-full w-full" style={{ maxWidth: "100%" }} />
	);
}

type BarcodeFormatGridProps = {
	formats: BarcodeFormatInfo[];
	activeFormat: BarcodeFormat;
	onFormatChange: (format: BarcodeFormat) => void;
	onSampleSelect: (sample: string) => void;
};

export function BarcodeFormatGrid({
	formats,
	activeFormat,
	onFormatChange,
	onSampleSelect,
}: BarcodeFormatGridProps) {
	return (
		<div className="flex flex-col gap-3">
			<span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
				Formatos disponíveis
			</span>
			<div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
				{formats.map((f) => {
					const isActive = f.value === activeFormat;
					return (
						<button
							key={f.value}
							type="button"
							onClick={() => {
								onFormatChange(f.value);
								onSampleSelect(f.sample);
							}}
							className={cn(
								"flex flex-col items-center gap-2 rounded-lg border bg-card p-3 text-left transition-colors",
								isActive
									? "border-primary bg-primary/5"
									: "border-border hover:bg-muted/50",
							)}
						>
							<span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
								{f.group}
							</span>
							<div className="hidden h-8 w-20 md:block">
								<FormatMiniPreview format={f.value} value={f.sample} />
							</div>
							<span className="text-sm font-semibold">{f.label}</span>
						</button>
					);
				})}
			</div>
		</div>
	);
}
