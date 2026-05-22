"use client";

import { Building2, RefreshCw } from "lucide-react";
import { useState } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { NumberPill } from "@/components/shared/number-pill";
import { PaneHeader } from "@/components/shared/pane-header";
import { Button } from "@/components/ui/button";
import { generateMultipleCNPJ } from "@/lib/cnpj/generate";
import { cn } from "@/lib/utils";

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

const MONTHS = [
	"jan",
	"fev",
	"mar",
	"abr",
	"mai",
	"jun",
	"jul",
	"ago",
	"set",
	"out",
	"nov",
	"dez",
];

function formatTime(date: Date): string {
	const pad = (n: number) => String(n).padStart(2, "0");
	return `${pad(date.getDate())} ${MONTHS[date.getMonth()]} · ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function CnpjGenerator() {
	const [quantity, setQuantity] = useState(1);
	const [formatted, setFormatted] = useState(true);
	const [cnpjs, setCnpjs] = useState<{ id: string; value: string }[]>([]);
	const [timestamp, setTimestamp] = useState<Date | null>(null);

	function handleGenerate() {
		const result = generateMultipleCNPJ(quantity, formatted);
		setCnpjs(
			result.map((cnpj, i) => ({ id: `${Date.now()}-${i}`, value: cnpj })),
		);
		setTimestamp(new Date());
	}

	const stats: [string, string][] = [
		["Formato", formatted ? "##.###.###/####-##" : "14 dígitos"],
		["Algoritmo", "Módulo 11"],
		["Validação", "Matemática"],
		["Uso", "Apenas testes"],
	];

	return (
		<div className="mx-auto flex w-full max-w-230 flex-col gap-4">
			{/* [1] Hero card */}
			<div className="rounded-xl border border-border bg-card px-5 py-5 shadow-[0_10px_30px_-16px_rgba(15,15,18,0.16)]">
				<div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-5">
					<div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary md:flex">
						<Building2 className="h-5 w-5" strokeWidth={1.75} />
					</div>

					<div className="min-w-0 flex-1">
						<div className="flex min-h-10 items-center" aria-live="polite">
							{cnpjs.length > 0 ? (
								<span className="break-all font-mono text-lg font-semibold tracking-wide text-foreground md:text-xl">
									{cnpjs[0].value}
								</span>
							) : (
								<span className="text-sm text-muted-foreground">
									Configure e clique em Gerar
								</span>
							)}
						</div>
						{cnpjs.length > 1 && (
							<p className="mt-1 text-[11.5px] text-muted-foreground">
								+{cnpjs.length - 1} CNPJ{cnpjs.length - 1 > 1 ? "s" : ""} abaixo
							</p>
						)}
					</div>

					<div className="flex justify-center items-center gap-2 max-md:mt-2">
						<Button
							variant={cnpjs.length === 0 ? "default" : "ghost"}
							size={cnpjs.length === 0 ? "sm" : "icon-sm"}
							onClick={handleGenerate}
							aria-label="Gerar novo CNPJ"
						>
							<RefreshCw className="h-3.5 w-3.5" />
							{cnpjs.length === 0 && "Gerar"}
						</Button>
						{cnpjs.length > 0 && (
							<CopyButton
								text={cnpjs[0]?.value ?? ""}
								variant="outline"
								size="sm"
								disabled={cnpjs.length === 0}
							/>
						)}
					</div>
				</div>
			</div>

			{/* [2] Options row */}
			<div className="flex flex-col items-center gap-4 md:justify-center">
				<NumberPill
					label="Quantidade"
					value={quantity}
					onChange={setQuantity}
					min={1}
					max={100}
					ariaLabelInc="Aumentar quantidade"
					ariaLabelDec="Diminuir quantidade"
					className="rounded-full border border-border bg-card px-3.5 py-2"
				/>

				<div className="grid grid-cols-2 md:flex gap-2 max-sm:w-full">
					<ToggleChip
						label="Formatado"
						active={formatted}
						onClick={() => setFormatted(true)}
					/>
					<ToggleChip
						label="Sem pontuação"
						active={!formatted}
						onClick={() => setFormatted(false)}
					/>
				</div>
			</div>

			{/* [3] Results pane */}
			{cnpjs.length > 1 && (
				<div className="overflow-hidden rounded-lg border border-border bg-card">
					<PaneHeader
						title="Resultados"
						badge={
							<span className="rounded border border-border bg-muted px-1.5 py-px font-mono text-[10px] text-muted-foreground">
								{cnpjs.length}
							</span>
						}
						actions={
							<div className="flex items-center gap-1">
								{timestamp && (
									<span className="font-mono text-[11px] text-muted-foreground mr-1">
										{formatTime(timestamp)}
									</span>
								)}
								<CopyButton
									text={cnpjs.map((c) => c.value).join("\n")}
									label="Copiar todos"
									size="sm"
									variant="ghost"
								/>
							</div>
						}
					/>
					<ul className="max-h-72 divide-y divide-border overflow-y-auto">
						{cnpjs.map((item) => (
							<li
								key={item.id}
								className="flex items-center justify-between gap-2 px-4 py-2.5"
							>
								<span className="truncate font-mono text-xs text-foreground">
									{item.value}
								</span>
								<CopyButton
									text={item.value}
									iconOnly
									variant="ghost"
									size="icon-sm"
								/>
							</li>
						))}
					</ul>
				</div>
			)}

			{/* [4] Stats row */}
			<div className="grid grid-cols-2 overflow-hidden rounded-lg border border-border divide-x divide-y divide-border md:grid-cols-4 md:divide-y-0">
				{stats.map(([label, value]) => (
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
