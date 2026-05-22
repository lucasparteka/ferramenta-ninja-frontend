"use client";

import {
	ArrowLeftRight,
	GitCompare,
	Pencil,
	SlidersHorizontal,
	Trash2,
	Upload,
} from "lucide-react";
import { useRef } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { buildLines, type DiffLine, DiffPane } from "./diff-result";
import { useDiff } from "./use-diff";

type DiffOptions = {
	ignoreCase: boolean;
	ignoreWhitespace: boolean;
	showOnlyDifferences: boolean;
	granularity: "char" | "word" | "line";
};

function DiffToggle({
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
				"inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.25 text-xs font-medium transition-colors",
				active
					? "border-primary/30 bg-primary/10 text-primary"
					: "border-border bg-card text-muted-foreground hover:text-foreground",
			)}
		>
			<span
				className={cn(
					"h-1.5 w-1.5 rounded-full",
					active ? "bg-primary" : "bg-muted-foreground/40",
				)}
			/>
			{label}
		</button>
	);
}

type DiffSidePaneProps = {
	label: string;
	dotClass: string;
	text: string;
	onChange: (v: string) => void;
	diffLines: DiffLine[] | null;
	side: "left" | "right";
	showOnlyDifferences: boolean;
	onEdit: () => void;
};

function DiffSidePane({
	label,
	dotClass,
	text,
	onChange,
	diffLines,
	side,
	showOnlyDifferences,
	onEdit,
}: DiffSidePaneProps) {
	const inputRef = useRef<HTMLInputElement>(null);

	function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = (ev) => {
			if (typeof ev.target?.result === "string") onChange(ev.target.result);
		};
		reader.readAsText(file);
		e.target.value = "";
	}

	const lineCount = diffLines?.length ?? 0;

	return (
		<div className="flex flex-col overflow-hidden rounded-[10px] border border-border bg-card">
			<div className="flex items-center gap-2.5 border-b border-border bg-muted/40 px-3.5 py-2.5 text-[12px] font-medium text-muted-foreground">
				<span className={cn("size-1.75 shrink-0 rounded-full", dotClass)} />
				<span className="font-semibold text-foreground">{label}</span>

				{diffLines ? (
					<>
						<span className="inline-flex items-center gap-1.25 rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
							{lineCount} {lineCount === 1 ? "linha" : "linhas"}
						</span>
						<div className="flex-1" />
						<Button
							variant="ghost"
							size="icon-sm"
							onClick={onEdit}
							aria-label="Editar"
						>
							<Pencil className="h-3.5 w-3.5" />
						</Button>
						<CopyButton text={text} iconOnly variant="ghost" size="icon-sm" />
					</>
				) : (
					<>
						{text.length > 0 && (
							<span className="text-muted-foreground">
								· {text.length} chars
							</span>
						)}
						<div className="flex-1" />
						<input
							ref={inputRef}
							type="file"
							accept=".txt,.json"
							className="hidden"
							onChange={handleFile}
							aria-label="Carregar arquivo"
						/>
						<Button
							type="button"
							variant="ghost"
							size="icon-sm"
							onClick={() => inputRef.current?.click()}
							aria-label="Carregar arquivo"
						>
							<Upload className="h-3.5 w-3.5" />
						</Button>
						<CopyButton
							text={text}
							disabled={!text}
							iconOnly
							variant="ghost"
							size="icon-sm"
						/>
						<Button
							variant="ghost"
							size="icon-sm"
							onClick={() => onChange("")}
							disabled={!text}
							aria-label="Limpar"
						>
							<Trash2 className="h-3.5 w-3.5" />
						</Button>
					</>
				)}
			</div>

			{diffLines ? (
				<DiffPane
					lines={diffLines}
					side={side}
					showOnlyDifferences={showOnlyDifferences}
				/>
			) : (
				<textarea
					value={text}
					onChange={(e) => onChange(e.target.value)}
					placeholder={`Cole o texto ${label.toLowerCase()} aqui...`}
					className="min-h-70 flex-1 resize-none bg-transparent p-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
					spellCheck={false}
				/>
			)}
		</div>
	);
}

export function TextDiff() {
	const {
		leftText,
		rightText,
		diffResult,
		hasCompared,
		options,
		setLeftText,
		setRightText,
		setOptions,
		computeDiff,
		clearAll,
		resetComparison,
		swapTexts,
	} = useDiff();

	const additions = diffResult.filter(([type]) => type === 1).length;
	const removals = diffResult.filter(([type]) => type === -1).length;

	const leftLines = hasCompared ? buildLines(diffResult, "left") : null;
	const rightLines = hasCompared ? buildLines(diffResult, "right") : null;

	function toggle(key: keyof Omit<DiffOptions, "granularity">) {
		setOptions({ ...options, [key]: !options[key] });
	}

	const hasContent = !!(leftText || rightText);

	const optionToggles = (
		<>
			<DiffToggle
				label="Ignorar espaços"
				active={options.ignoreWhitespace}
				onClick={() => toggle("ignoreWhitespace")}
			/>
			<DiffToggle
				label="Ignorar case"
				active={options.ignoreCase}
				onClick={() => toggle("ignoreCase")}
			/>
			<DiffToggle
				label="Só diferenças"
				active={options.showOnlyDifferences}
				onClick={() => toggle("showOnlyDifferences")}
			/>
		</>
	);

	const granularityPicker = (
		<div className="flex overflow-hidden rounded-lg border border-border">
			<button
				type="button"
				className={cn(
					"px-2.5 py-1.25 text-xs font-medium transition-colors",
					options.granularity === "char"
						? "bg-primary/10 text-primary"
						: "bg-card text-muted-foreground hover:text-foreground",
				)}
				onClick={() => setOptions({ ...options, granularity: "char" })}
			>
				Char
			</button>
			<button
				type="button"
				className={cn(
					"border-l border-border px-2.5 py-1.25 text-xs font-medium transition-colors",
					options.granularity === "word"
						? "bg-primary/10 text-primary"
						: "bg-card text-muted-foreground hover:text-foreground",
				)}
				onClick={() => setOptions({ ...options, granularity: "word" })}
			>
				Palavra
			</button>
			<button
				type="button"
				className={cn(
					"border-l border-border px-2.5 py-1.25 text-xs font-medium transition-colors",
					options.granularity === "line"
						? "bg-primary/10 text-primary"
						: "bg-card text-muted-foreground hover:text-foreground",
				)}
				onClick={() => setOptions({ ...options, granularity: "line" })}
			>
				Linha
			</button>
		</div>
	);

	const statsChips = hasCompared ? (
		<>
			<span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2 py-0.75 text-[11.5px] font-medium text-muted-foreground">
				<span className="h-1.5 w-1.5 rounded-full bg-success" />+{additions}{" "}
				adições
			</span>
			<span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2 py-0.75 text-[11.5px] font-medium text-muted-foreground">
				<span className="h-1.5 w-1.5 rounded-full bg-destructive" />−{removals}{" "}
				remoções
			</span>
		</>
	) : null;

	return (
		<div className="mx-auto flex w-full flex-col gap-3.5">
			<div className="flex items-center gap-2 rounded-[10px] border border-border bg-card px-3 py-2.5 md:hidden">
				<span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
					Opções
				</span>
				<div className="flex-1" />
				<Sheet>
					<SheetTrigger
						render={
							<Button variant="ghost" size="icon-sm" aria-label="Opções" />
						}
					>
						<SlidersHorizontal className="h-3.5 w-3.5" />
					</SheetTrigger>
					<SheetContent side="bottom">
						<SheetHeader>
							<SheetTitle>Opções</SheetTitle>
						</SheetHeader>
						<div className="space-y-5 px-4 pb-6">
							<div>
								<p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
									Opções
								</p>
								<div className="flex flex-wrap gap-2">{optionToggles}</div>
							</div>
							<div>
								<p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
									Granularidade
								</p>
								{granularityPicker}
							</div>
							{hasCompared && (
								<div className="flex flex-wrap gap-2">{statsChips}</div>
							)}
							<div className="flex items-center gap-2 border-t border-border pt-4">
								<Button
									variant="ghost"
									size="sm"
									onClick={swapTexts}
									disabled={!hasContent}
								>
									<ArrowLeftRight className="mr-1.5 h-3.5 w-3.5" />
									Inverter
								</Button>
								<Button
									variant="ghost"
									size="icon-sm"
									onClick={clearAll}
									disabled={!hasContent}
									aria-label="Limpar tudo"
								>
									<Trash2 className="h-3.5 w-3.5" />
								</Button>
							</div>
						</div>
					</SheetContent>
				</Sheet>
				<Button size="sm" onClick={computeDiff} disabled={!hasContent}>
					<GitCompare className="mr-1.5 h-3 w-3" />
					Comparar
				</Button>
			</div>

			{/* [2b] Options toolbar — desktop only */}
			<div className="hidden flex-wrap items-center gap-2 rounded-[10px] border border-border bg-card px-3 py-2.5 md:flex">
				<span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
					Opções
				</span>

				{optionToggles}

				<div className="mx-1.5 h-4.5 w-px self-center bg-border" />

				<span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
					Granularidade
				</span>
				{granularityPicker}

				<div className="flex-1" />

				{statsChips}

				{hasCompared && (
					<div className="mx-1.5 h-4.5 w-px self-center bg-border" />
				)}

				<Button
					variant="ghost"
					size="sm"
					onClick={swapTexts}
					disabled={!hasContent}
				>
					<ArrowLeftRight className="mr-1.5 h-3.5 w-3.5" />
					Inverter
				</Button>
				<Button
					variant="ghost"
					size="icon-sm"
					onClick={clearAll}
					disabled={!hasContent}
					aria-label="Limpar tudo"
				>
					<Trash2 className="h-3.5 w-3.5" />
				</Button>
				<Button size="sm" onClick={computeDiff} disabled={!hasContent}>
					<GitCompare className="mr-1.5 h-3 w-3" />
					Comparar
				</Button>
			</div>

			{/* [3] Split panes */}
			<div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
				<DiffSidePane
					label="Original"
					dotClass="bg-destructive/70"
					text={leftText}
					onChange={setLeftText}
					diffLines={leftLines}
					side="left"
					showOnlyDifferences={options.showOnlyDifferences}
					onEdit={resetComparison}
				/>
				<DiffSidePane
					label="Modificado"
					dotClass="bg-success/80"
					text={rightText}
					onChange={setRightText}
					diffLines={rightLines}
					side="right"
					showOnlyDifferences={options.showOnlyDifferences}
					onEdit={resetComparison}
				/>
			</div>
		</div>
	);
}
