"use client";

import { Barcode } from "lucide-react";
import type { RefObject } from "react";
import { cn } from "@/lib/utils";

const gridBgStyle = {
	backgroundImage:
		"linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
	backgroundSize: "20px 20px",
	backgroundPosition: "-1px -1px",
} as React.CSSProperties;

type BarcodePreviewProps = {
	svgRef: RefObject<SVGSVGElement | null>;
	generated: boolean;
	error: string;
	transparentBg: boolean;
};

export function BarcodePreview({
	svgRef,
	generated,
	error,
	transparentBg,
}: BarcodePreviewProps) {
	return (
		<div
			className={cn(
				"relative flex min-h-[180px] flex-col items-center justify-center overflow-hidden rounded-[10px] border border-border bg-card md:min-h-[230px]",
				!transparentBg && generated && "bgrid",
			)}
			style={generated && !transparentBg ? gridBgStyle : undefined}
		>
			{error ? (
				<div className="flex flex-col items-center gap-2 p-6 text-center">
					<Barcode className="h-8 w-8 text-destructive/40" />
					<p className="text-sm text-destructive">{error}</p>
				</div>
			) : generated ? (
				<svg
					ref={svgRef}
					className="max-w-full px-4 py-6"
					style={{ maxWidth: "100%", height: "auto" }}
				/>
			) : (
				<div className="flex flex-col items-center gap-2 p-6 text-center">
					<Barcode className="h-10 w-10 text-muted-foreground/40" />
					<p className="text-sm text-muted-foreground">
						Configure e clique em Gerar
					</p>
				</div>
			)}
		</div>
	);
}
