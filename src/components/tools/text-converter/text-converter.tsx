"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { PaneHeader } from "@/components/shared/pane-header";
import { Button } from "@/components/ui/button";
import {
	capitalize,
	removeAccents,
	removeExtraSpaces,
	reverseText,
	toLowercase,
	toUppercase,
} from "@/lib/text/transformations";
import { cn } from "@/lib/utils";

type TransformKey =
	| "uppercase"
	| "lowercase"
	| "capitalize"
	| "removeExtraSpaces"
	| "removeAccents"
	| "reverseText";

const transformMap: Record<TransformKey, (text: string) => string> = {
	uppercase: toUppercase,
	lowercase: toLowercase,
	capitalize: capitalize,
	removeExtraSpaces: removeExtraSpaces,
	removeAccents: removeAccents,
	reverseText: reverseText,
};

const transformations: { key: TransformKey; label: string }[] = [
	{ key: "uppercase", label: "MAIÚSCULO" },
	{ key: "lowercase", label: "minúsculo" },
	{ key: "capitalize", label: "Capitalizar" },
	{ key: "removeExtraSpaces", label: "Remover espaços" },
	{ key: "removeAccents", label: "Remover acentos" },
	{ key: "reverseText", label: "Inverter" },
];

export function TextConverter() {
	const [input, setInput] = useState("");
	const [output, setOutput] = useState("");

	function handleTransform(key: string) {
		const fn = transformMap[key as TransformKey];
		if (!fn || !input.trim()) return;
		setOutput(fn(input));
	}

	function handleClear() {
		setInput("");
		setOutput("");
	}

	const inputLen = input.length;
	const outputLen = output.length;
	const hasContent = !!(input || output);

	return (
		<div className="mx-auto flex w-full max-w-[1536px] flex-col gap-3.5">
			{/* [1] Toolbar / Opções */}
			<div className="flex flex-wrap items-center gap-2 rounded-[10px] border border-border bg-card px-3 py-2.5">
				<span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
					Transformar
				</span>

				{transformations.map((t) => (
					<Button
						key={t.key}
						variant="outline"
						size="sm"
						onClick={() => handleTransform(t.key)}
						disabled={!input.trim()}
					>
						{t.label}
					</Button>
				))}

				<div className="flex-1" />

				<span
					className={cn(
						"inline-flex items-center gap-1.5 rounded-full px-2 py-0.75 text-[11.5px] font-medium",
						output
							? "bg-success/10 text-success"
							: "bg-muted text-muted-foreground",
					)}
				>
					<span
						className={cn(
							"h-1.5 w-1.5 rounded-full",
							output ? "bg-success" : "bg-muted-foreground/40",
						)}
					/>
					{output ? "Transformado" : "Aguardando"}
				</span>

				<span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2 py-0.75 text-[11.5px] font-mono font-medium text-muted-foreground tabular-nums">
					{inputLen} chars
				</span>

				{output && (
					<span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2 py-0.75 text-[11.5px] font-mono font-medium text-muted-foreground tabular-nums">
						{outputLen} chars
					</span>
				)}

				<div className="mx-1.5 h-4.5 w-px self-center bg-border" />

				<Button
					variant="ghost"
					size="icon-sm"
					onClick={handleClear}
					disabled={!hasContent}
					aria-label="Limpar tudo"
				>
					<Trash2 className="h-3.5 w-3.5" />
				</Button>
			</div>

			{/* [2] Split panes */}
			<div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
				{/* Entrada */}
				<div className="flex flex-col overflow-hidden rounded-[10px] border border-border bg-card">
					<PaneHeader
						title="Entrada"
						actions={
							<Button
								variant="ghost"
								size="icon-sm"
								aria-label="Limpar"
								onClick={() => setInput("")}
								disabled={!input}
							>
								<Trash2 className="h-3.5 w-3.5" />
							</Button>
						}
					/>
					<textarea
						value={input}
						onChange={(e) => setInput(e.target.value)}
						placeholder="Cole ou digite o texto que deseja converter..."
						className="min-h-70 flex-1 resize-none bg-transparent p-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
						spellCheck={false}
					/>
				</div>

				{/* Resultado */}
				<div className="flex flex-col overflow-hidden rounded-[10px] border border-border bg-card">
					<PaneHeader
						title="Resultado"
						actions={
							<CopyButton
								text={output}
								disabled={!output}
								variant="ghost"
								size="icon-sm"
								iconOnly
							/>
						}
					/>
					<div className="min-h-70 flex-1 bg-muted/20 p-3 cursor-default select-all">
						{output ? (
							<pre className="font-mono text-sm whitespace-pre-wrap break-all text-foreground">
								{output}
							</pre>
						) : (
							<p className="text-sm text-muted-foreground">
								O resultado aparecerá aqui...
							</p>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
