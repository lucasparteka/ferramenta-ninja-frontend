"use client";

import { CopyButton } from "@/components/shared/copy-button";
import { PaneHeader } from "@/components/shared/pane-header";
import { cn } from "@/lib/utils";

type DiffTuple = [-1 | 0 | 1, string];

export type LineChunk = { type: -1 | 0 | 1; text: string };
export type DiffLine = {
	lineNumber: number;
	hasChange: boolean;
	chunks: LineChunk[];
};

type DiffResultProps = {
	diffResult: DiffTuple[];
	showOnlyDifferences: boolean;
	leftText?: string;
	rightText?: string;
};

export function buildLines(
	diffResult: DiffTuple[],
	side: "left" | "right",
): DiffLine[] {
	const keep = side === "left" ? ([0, -1] as number[]) : ([0, 1] as number[]);
	const changeType = side === "left" ? -1 : 1;

	const lines: DiffLine[] = [];
	let current: DiffLine = { lineNumber: 1, hasChange: false, chunks: [] };

	for (const [type, text] of diffResult) {
		if (!keep.includes(type)) continue;
		const parts = text.split("\n");
		for (let p = 0; p < parts.length; p++) {
			const part = parts[p];
			if (part.length > 0) {
				if (type === changeType) current.hasChange = true;
				const last = current.chunks.at(-1);
				if (last?.type === type) {
					last.text += part;
				} else {
					current.chunks.push({ type: type as -1 | 0 | 1, text: part });
				}
			}
			if (p < parts.length - 1) {
				lines.push(current);
				current = {
					lineNumber: lines.length + 1,
					hasChange: false,
					chunks: [],
				};
			}
		}
	}
	if (current.chunks.length > 0) lines.push(current);
	return lines;
}

type DiffPaneInternalProps = {
	lines: DiffLine[];
	side: "left" | "right";
	showOnlyDifferences: boolean;
};

export function DiffPane({
	lines,
	side,
	showOnlyDifferences,
}: DiffPaneInternalProps) {
	const visible = showOnlyDifferences
		? lines.filter((l) => l.hasChange)
		: lines;
	const marker = side === "left" ? "−" : "+";

	if (visible.length === 0) {
		return (
			<div className="flex items-center justify-center py-8 text-xs text-muted-foreground">
				Nenhuma diferença encontrada
			</div>
		);
	}

	return (
		<div className="min-h-70 max-h-96 overflow-auto py-[10px]">
			{visible.map((line) => (
				<div
					key={line.lineNumber}
					className={cn(
						"grid grid-cols-[38px_14px_1fr] font-mono text-[12.5px] leading-[1.7]",
						line.hasChange && side === "left" && "bg-destructive-soft",
						line.hasChange && side === "right" && "bg-success-soft",
					)}
				>
					<span className="select-none pr-[10px] text-right text-muted-foreground/40">
						{line.lineNumber}
					</span>
					<span
						className={cn(
							"select-none text-center",
							line.hasChange && side === "left" && "text-destructive",
							line.hasChange && side === "right" && "text-success",
						)}
					>
						{line.hasChange ? marker : " "}
					</span>
					<span className="whitespace-pre text-foreground">
						{line.chunks.map((chunk, ci) => (
							<span
								// biome-ignore lint/suspicious/noArrayIndexKey: chunk position is stable within its line
								key={ci}
								className={cn(
									chunk.type === -1 &&
										"rounded-[3px] bg-destructive/15 line-through decoration-destructive/40",
									chunk.type === 1 && "rounded-[3px] bg-success/15",
								)}
							>
								{chunk.text}
							</span>
						))}
					</span>
				</div>
			))}
		</div>
	);
}

export function DiffResult({
	diffResult,
	showOnlyDifferences,
	leftText,
	rightText,
}: DiffResultProps) {
	const leftLines = buildLines(diffResult, "left");
	const rightLines = buildLines(diffResult, "right");
	const leftLineCount = leftLines.length;
	const rightLineCount = rightLines.length;

	return (
		<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
			<div className="overflow-hidden rounded-[10px] border border-border bg-card shadow-sm">
				<PaneHeader
					title={
						<>
							<span className="h-2 w-2 rounded-full bg-destructive/70" />
							Original
						</>
					}
					badge={
						<span className="font-normal text-muted-foreground">
							· {leftLineCount} {leftLineCount === 1 ? "linha" : "linhas"}
						</span>
					}
					actions={
						leftText !== undefined ? (
							<CopyButton
								text={leftText}
								iconOnly
								variant="ghost"
								size="icon-sm"
							/>
						) : undefined
					}
				/>
				<DiffPane
					lines={leftLines}
					side="left"
					showOnlyDifferences={showOnlyDifferences}
				/>
			</div>

			<div className="overflow-hidden rounded-[10px] border border-border bg-card shadow-sm">
				<PaneHeader
					title={
						<>
							<span className="h-2 w-2 rounded-full bg-success/80" />
							Modificado
						</>
					}
					badge={
						<span className="font-normal text-muted-foreground">
							· {rightLineCount} {rightLineCount === 1 ? "linha" : "linhas"}
						</span>
					}
					actions={
						rightText !== undefined ? (
							<CopyButton
								text={rightText}
								iconOnly
								variant="ghost"
								size="icon-sm"
							/>
						) : undefined
					}
				/>
				<DiffPane
					lines={rightLines}
					side="right"
					showOnlyDifferences={showOnlyDifferences}
				/>
			</div>
		</div>
	);
}
