"use client";

import { Check, SlidersHorizontal, Trash2, Wand2 } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { StatusBar } from "@/components/shared/status-bar";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { countNodes, JsonTreeView, type JsonTreeViewHandle } from "./json-tree";

type Status = "idle" | "valid" | "invalid" | "formatted" | "minified";
type ViewMode = "textarea" | "code";

type ErrorInfo = {
	message: string;
	line: number;
	column: number;
};

function parseErrorPosition(error: SyntaxError, input: string): ErrorInfo {
	const match = error.message.match(/position\s+(\d+)/i);
	let pos = 0;
	if (match) pos = parseInt(match[1], 10);
	const lines = input.substring(0, pos).split("\n");
	return {
		message: error.message,
		line: lines.length,
		column: lines[lines.length - 1].length + 1,
	};
}

function highlightJSON(json: string): string {
	const span = (content: string, cls: string) =>
		`<span class="${cls}">${content}</span>`;
	return json
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(
			/("(?:[^"\\]|\\.)*")(\s*:)/g,
			(_, key, sep) => span(key, "token-key") + sep,
		)
		.replace(
			/:\s*("(?:[^"\\]|\\.)*")/g,
			(_: string, str: string) => `: ${span(str, "token-string")}`,
		)
		.replace(
			/:\s*(-?\d+\.?\d*(?:[eE][+-]?\d+)?)/g,
			(_: string, num: string) => `: ${span(num, "token-number")}`,
		)
		.replace(
			/:\s*(true|false|null)/g,
			(_: string, kw: string) => `: ${span(kw, "token-boolean")}`,
		);
}

function JsonCodeView({ code }: { code: string }) {
	const lines = useMemo(() => {
		const highlighted = highlightJSON(code);
		return highlighted.split("\n").map((html, idx) => ({
			id: `line-${idx + 1}`,
			lineNumber: idx + 1,
			html,
		}));
	}, [code]);

	return (
		<div className="json-formatter flex-1 overflow-auto py-2.5">
			{lines.map((line) => (
				<div
					key={line.id}
					className="grid"
					style={{ gridTemplateColumns: "40px 1fr" }}
				>
					<span className="select-none pr-3 text-right font-mono text-[11px] leading-[1.75] text-muted-foreground/50">
						{line.lineNumber}
					</span>
					<span
						className="whitespace-pre pr-3 font-mono text-[12.5px] leading-[1.75]"
						// biome-ignore lint/security/noDangerouslySetInnerHtml: syntax highlighting
						dangerouslySetInnerHTML={{ __html: line.html || "&#8203;" }}
					/>
				</div>
			))}
		</div>
	);
}

function StatusBadge({ status }: { status: Status }) {
	if (status === "valid" || status === "formatted" || status === "minified") {
		return (
			<span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-success">
				<Check className="h-3 w-3" />
				Válido
			</span>
		);
	}
	if (status === "invalid") {
		return (
			<span className="text-[11.5px] font-medium text-destructive">
				Inválido
			</span>
		);
	}
	return null;
}

export function JsonFormatter() {
	const [input, setInput] = useState("");
	const [formattedOutput, setFormattedOutput] = useState("");
	const [parsedData, setParsedData] = useState<unknown>(null);
	const [viewMode, setViewMode] = useState<ViewMode>("textarea");
	const [status, setStatus] = useState<Status>("idle");
	const [mode, setMode] = useState<"format" | "minify">("format");
	const [indentSize, setIndentSize] = useState<2 | 4>(2);
	const [error, setError] = useState<ErrorInfo | null>(null);
	const treeRef = useRef<JsonTreeViewHandle>(null);

	function processInput(
		value: string,
		currentMode: "format" | "minify",
		currentIndent: 2 | 4,
	) {
		try {
			const parsed = JSON.parse(value);
			const formatted =
				currentMode === "format"
					? JSON.stringify(parsed, null, currentIndent)
					: JSON.stringify(parsed);
			setFormattedOutput(formatted);
			setParsedData(parsed);
			setStatus(currentMode === "format" ? "formatted" : "minified");
			setViewMode("code");
			setError(null);
		} catch (e) {
			if (e instanceof SyntaxError) {
				setStatus("invalid");
				setError(parseErrorPosition(e, value));
			}
		}
	}

	function handleInputChange(value: string) {
		setInput(value);
		if (!value.trim()) {
			setStatus("idle");
			setError(null);
			return;
		}
		try {
			JSON.parse(value);
			setStatus("valid");
			setError(null);
		} catch (e) {
			if (e instanceof SyntaxError) {
				setStatus("invalid");
				setError(parseErrorPosition(e, value));
			}
		}
	}

	function handleFormat() {
		if (!input.trim()) return;
		processInput(input, mode, indentSize);
	}

	function handleEdit() {
		setInput(formattedOutput || input);
		setViewMode("textarea");
		setStatus("valid");
		setError(null);
	}

	function handleClear() {
		setInput("");
		setFormattedOutput("");
		setParsedData(null);
		setViewMode("textarea");
		setStatus("idle");
		setError(null);
	}

	function handleModeChange(v: string) {
		const newMode = v as "format" | "minify";
		setMode(newMode);
		if (viewMode === "code" && input.trim()) {
			processInput(input, newMode, indentSize);
		}
	}

	function handleIndentChange(size: 2 | 4) {
		setIndentSize(size);
		if (viewMode === "code" && mode === "format" && input.trim()) {
			processInput(input, mode, size);
		}
	}

	function handleExpandAll() {
		treeRef.current?.expandAll();
	}

	function handleCollapseAll() {
		treeRef.current?.collapseAll();
	}

	const inputLines = input.split("\n").length;
	const inputBytes = new TextEncoder().encode(input).length;
	const outputBytes = new TextEncoder().encode(formattedOutput).length;
	const outputLines = formattedOutput.split("\n").length;
	const nodeCount = useMemo(
		() => (parsedData != null ? countNodes(parsedData) : 0),
		[parsedData],
	);

	const modeSelector = (
		<div className="flex overflow-hidden rounded-lg border border-border">
			<button
				type="button"
				className={cn(
					"px-2.5 py-1.25 text-xs font-medium transition-colors",
					mode === "format"
						? "bg-primary/10 text-primary"
						: "bg-card text-muted-foreground hover:text-foreground",
				)}
				onClick={() => handleModeChange("format")}
			>
				Formatar
			</button>
			<button
				type="button"
				className={cn(
					"border-l border-border px-2.5 py-1.25 text-xs font-medium transition-colors",
					mode === "minify"
						? "bg-primary/10 text-primary"
						: "bg-card text-muted-foreground hover:text-foreground",
				)}
				onClick={() => handleModeChange("minify")}
			>
				Minificar
			</button>
		</div>
	);

	const indentSelector = (
		<div className="flex overflow-hidden rounded-lg border border-border w-fit">
			<button
				type="button"
				className={cn(
					"px-2.5 py-1.25 text-xs font-medium transition-colors",
					indentSize === 2
						? "bg-primary/10 text-primary"
						: "bg-card text-muted-foreground hover:text-foreground",
				)}
				onClick={() => handleIndentChange(2)}
			>
				2
			</button>
			<button
				type="button"
				className={cn(
					"border-l border-border px-2.5 py-1.25 text-xs font-medium transition-colors",
					indentSize === 4
						? "bg-primary/10 text-primary"
						: "bg-card text-muted-foreground hover:text-foreground",
				)}
				onClick={() => handleIndentChange(4)}
			>
				4
			</button>
		</div>
	);

	return (
		<div className="flex flex-col gap-3.5">
			{/* Mobile toolbar */}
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
									Modo
								</p>
								{modeSelector}
							</div>
							{mode === "format" && (
								<div>
									<p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
										Indentação
									</p>
									{indentSelector}
								</div>
							)}
							<div className="flex items-center gap-2 border-t border-border pt-4 w-fit">
								<CopyButton
									text={formattedOutput}
									disabled={!formattedOutput}
									size="sm"
									label="Copiar saída"
								/>
								<Button
									variant="ghost"
									size="icon-sm"
									onClick={handleClear}
									disabled={!input}
									aria-label="Limpar"
								>
									<Trash2 className="h-3.5 w-3.5" />
								</Button>
							</div>
						</div>
					</SheetContent>
				</Sheet>
				<Button size="sm" onClick={handleFormat} disabled={!input.trim()}>
					<Wand2 className="mr-1.5 h-3 w-3" />
					Formatar
				</Button>
			</div>

			{/* Desktop toolbar */}
			<div className="hidden items-center gap-2 rounded-[10px] border border-border bg-card px-3 py-2.5 md:flex">
				<span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
					Modo
				</span>
				{modeSelector}
				<div className="mx-1.5 h-4.5 w-px self-center bg-border" />
				{mode === "format" && (
					<>
						<span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
							Espaços:
						</span>
						{indentSelector}
					</>
				)}
				<div className="flex-1" />
				<Button
					variant="ghost"
					size="icon-sm"
					onClick={handleClear}
					disabled={!input}
					aria-label="Limpar"
				>
					<Trash2 className="h-3.5 w-3.5" />
				</Button>
				<Button size="sm" onClick={handleFormat} disabled={!input.trim()}>
					<Wand2 className="mr-1.5 h-3 w-3" />
					Formatar
				</Button>
			</div>

			{/* Main grid */}
			<div className="grid grid-cols-1 gap-3.5 md:grid-cols-[1.4fr_1fr]">
				{/* Editor pane */}
				<div className="flex max-h-[500px] flex-col overflow-hidden rounded-[10px] border border-border bg-card">
					<div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 border-b border-border bg-muted/40 px-3.5 py-2.5">
						<span className="text-xs font-semibold tracking-wider text-foreground">
							Editor
						</span>
						{viewMode === "code" && (
							<span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
								{outputLines} linhas · {inputBytes} bytes
							</span>
						)}
						<div className="flex-1" />
						<div className="flex items-center gap-1.5">
							<StatusBadge status={status} />
							{viewMode === "code" && (
								<>
									<CopyButton
										text={formattedOutput}
										disabled={!formattedOutput}
										iconOnly
										variant="ghost"
										size="icon-sm"
									/>
									<Button variant="ghost" size="xs" onClick={handleEdit}>
										Editar
									</Button>
								</>
							)}
						</div>
					</div>
					{viewMode === "textarea" ? (
						<>
							<Textarea
								value={input}
								onChange={(e) => handleInputChange(e.target.value)}
								placeholder='{"exemplo": "cole seu JSON aqui"}'
								spellCheck={false}
								className="min-h-64 flex-1 resize-none rounded-none border-0 bg-transparent p-3 font-mono text-sm shadow-none focus-visible:border-0 focus-visible:ring-0 md:min-h-80"
							/>
							{status === "invalid" && error && (
								<div className="border-t border-border bg-destructive/5 px-4 py-2 text-[11.5px] text-destructive">
									Erro: {error.message} · Linha {error.line}, col {error.column}
								</div>
							)}
						</>
					) : (
						<JsonCodeView code={formattedOutput} />
					)}
				</div>

				{/* Tree pane */}
				<div className="flex max-h-[500px] flex-col overflow-hidden rounded-[10px] border border-border bg-card">
					<div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 border-b border-border bg-muted/40 px-3.5 py-2.5">
						<span className="text-xs font-semibold tracking-wider text-foreground">
							Árvore
						</span>
						{parsedData != null && (
							<span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
								{nodeCount} nós
							</span>
						)}
						<div className="flex-1" />
						{parsedData != null && (
							<div className="flex items-center gap-1">
								<Button variant="ghost" size="xs" onClick={handleExpandAll}>
									Expandir tudo
								</Button>
								<Button variant="ghost" size="xs" onClick={handleCollapseAll}>
									Recolher tudo
								</Button>
							</div>
						)}
					</div>
					{parsedData != null ? (
						<JsonTreeView data={parsedData} ref={treeRef} />
					) : (
						<div className="flex min-h-64 flex-1 items-center justify-center p-6 text-center text-sm text-muted-foreground md:min-h-80">
							{status === "idle" || !input
								? "Cole um JSON e clique em Formatar para ver a árvore."
								: status === "invalid"
									? "JSON inválido — corrija os erros para visualizar a árvore."
									: null}
						</div>
					)}
				</div>
			</div>

			{/* Status bar */}
			<StatusBar
				className="rounded-[10px] border border-border mt-0"
				items={[
					{
						label: "",
						value:
							status === "invalid"
								? "Inválido"
								: status === "formatted" || status === "minified"
									? "Válido"
									: status === "valid"
										? "Válido"
										: "Aguardando",
						mono: false,
						variant:
							status === "invalid"
								? "danger"
								: status !== "idle"
									? "success"
									: "default",
					},
					{
						label: "Entrada",
						value: `${inputBytes} bytes · ${inputLines} linhas`,
						mono: true,
					},
					...(formattedOutput
						? [
								{
									label: "Saída",
									value: `${outputBytes} bytes`,
									mono: true,
								} as const,
							]
						: []),
				]}
				right={
					status === "invalid" && error ? (
						<span className="font-mono text-[11px] text-destructive">
							Linha {error.line}, coluna {error.column}
						</span>
					) : undefined
				}
			/>
		</div>
	);
}
