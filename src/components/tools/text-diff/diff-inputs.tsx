"use client";

import { ArrowLeftRight, Trash2, Upload } from "lucide-react";
import { useRef } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { Button } from "@/components/ui/button";

type DiffInputsProps = {
	leftText: string;
	rightText: string;
	onLeftChange: (value: string) => void;
	onRightChange: (value: string) => void;
	onSwap: () => void;
};

function FileUploadButton({ onLoad }: { onLoad: (content: string) => void }) {
	const inputRef = useRef<HTMLInputElement>(null);

	function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
		const file = event.target.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = (e) => {
			const content = e.target?.result;
			if (typeof content === "string") onLoad(content);
		};
		reader.readAsText(file);
		event.target.value = "";
	}

	return (
		<>
			<input
				ref={inputRef}
				type="file"
				accept=".txt,.json"
				className="hidden"
				onChange={handleFileChange}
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
		</>
	);
}

export function DiffInputs({
	leftText,
	rightText,
	onLeftChange,
	onRightChange,
	onSwap,
}: DiffInputsProps) {
	return (
		<div className="relative grid grid-cols-1 overflow-hidden rounded-[10px] border border-border bg-card shadow-[0_10px_30px_-16px_rgba(15,15,18,0.16)] md:grid-cols-2">
			{/* Original pane */}
			<div className="flex flex-col border-b border-border md:border-b-0 md:border-r">
				<div className="flex items-center gap-2 border-b border-border bg-muted/40 px-3 py-2">
					<span className="h-2 w-2 shrink-0 rounded-full bg-destructive/70" />
					<span className="text-xs font-semibold text-foreground">
						Original
					</span>
					{leftText.length > 0 && (
						<span className="text-xs text-muted-foreground">
							· {leftText.length} chars
						</span>
					)}
					<div className="flex-1" />
					<FileUploadButton onLoad={onLeftChange} />
					<CopyButton
						text={leftText}
						disabled={!leftText}
						variant="ghost"
						size="icon-sm"
						iconOnly
					/>
					<Button
						variant="ghost"
						size="icon-sm"
						onClick={() => onLeftChange("")}
						disabled={!leftText}
						aria-label="Limpar"
					>
						<Trash2 className="h-3.5 w-3.5" />
					</Button>
				</div>

				<textarea
					value={leftText}
					onChange={(e) => onLeftChange(e.target.value)}
					placeholder="Cole o texto original aqui..."
					className="min-h-[200px] flex-1 resize-none bg-transparent p-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
					spellCheck={false}
				/>
			</div>

			{/* Modified pane */}
			<div className="flex flex-col">
				<div className="flex items-center gap-2 border-b border-border bg-muted/40 px-3 py-2">
					<span className="h-2 w-2 shrink-0 rounded-full bg-success/80" />
					<span className="text-xs font-semibold text-foreground">
						Modificado
					</span>
					{rightText.length > 0 && (
						<span className="text-xs text-muted-foreground">
							· {rightText.length} chars
						</span>
					)}
					<div className="flex-1" />
					<FileUploadButton onLoad={onRightChange} />
					<CopyButton
						text={rightText}
						disabled={!rightText}
						variant="ghost"
						size="icon-sm"
						iconOnly
					/>
					<Button
						variant="ghost"
						size="icon-sm"
						onClick={() => onRightChange("")}
						disabled={!rightText}
						aria-label="Limpar"
					>
						<Trash2 className="h-3.5 w-3.5" />
					</Button>
				</div>

				<textarea
					value={rightText}
					onChange={(e) => onRightChange(e.target.value)}
					placeholder="Cole o texto modificado aqui..."
					className="min-h-[200px] flex-1 resize-none bg-transparent p-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
					spellCheck={false}
				/>
			</div>

			{/* Swap button — floating center, desktop only */}
			<div className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:flex">
				<button
					type="button"
					onClick={onSwap}
					className="rounded-full border border-border bg-card p-1.5 text-muted-foreground shadow-sm transition-colors hover:bg-muted hover:text-foreground"
					aria-label="Inverter textos"
				>
					<ArrowLeftRight className="h-3.5 w-3.5" />
				</button>
			</div>
		</div>
	);
}
