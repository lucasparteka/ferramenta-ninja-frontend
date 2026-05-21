"use client";

import { Fingerprint, Minus, Plus, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { CopyButton } from "@/components/shared/copy-button";
import { PaneHeader } from "@/components/shared/pane-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
	generateMultipleUuids,
	NAMESPACE_VALUES,
	type UuidNamespace,
	type UuidVersion,
} from "@/lib/uuid/generate";

const VERSIONS: { value: UuidVersion; label: string }[] = [
	{ value: "v1", label: "v1" },
	{ value: "v3", label: "v3" },
	{ value: "v4", label: "v4" },
	{ value: "v5", label: "v5" },
];

const NAMESPACES: { value: UuidNamespace; label: string }[] = [
	{ value: "dns", label: "DNS" },
	{ value: "url", label: "URL" },
	{ value: "custom", label: "Personalizado" },
];

const VERSION_STATS: Record<UuidVersion, [string, string][]> = {
	v1: [
		["Versão", "v1 · RFC 4122"],
		["Tipo", "Baseado em tempo"],
		["Entropia", "~60 bits"],
		["Unicidade", "Temporal + MAC"],
	],
	v3: [
		["Versão", "v3 · RFC 4122"],
		["Tipo", "MD5 · namespace"],
		["Entropia", "—"],
		["Unicidade", "Determinística"],
	],
	v4: [
		["Versão", "v4 · RFC 4122"],
		["Tipo", "Aleatório"],
		["Entropia", "122 bits"],
		["Unicidade", "Probabilística"],
	],
	v5: [
		["Versão", "v5 · RFC 4122"],
		["Tipo", "SHA-1 · namespace"],
		["Entropia", "—"],
		["Unicidade", "Determinística"],
	],
};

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

export function UuidGeneratorClient() {
	const [selectedVersion, setSelectedVersion] = useState<UuidVersion>("v4");
	const [quantity, setQuantity] = useState(1);
	const [name, setName] = useState("");
	const [namespaceType, setNamespaceType] = useState<UuidNamespace>("dns");
	const [customNamespace, setCustomNamespace] = useState("");
	const [uuids, setUuids] = useState<string[]>([]);

	const needsNameInput = selectedVersion === "v3" || selectedVersion === "v5";

	useEffect(() => {
		setUuids(generateMultipleUuids(1, "v4"));
	}, []);

	function handleGenerate() {
		if (
			needsNameInput &&
			namespaceType === "custom" &&
			!customNamespace.trim()
		) {
			toast.error("Informe um UUID de namespace personalizado.");
			return;
		}
		const ns =
			namespaceType === "custom"
				? customNamespace
				: NAMESPACE_VALUES[namespaceType];
		const count = needsNameInput ? 1 : Math.min(100, Math.max(1, quantity));
		setUuids(
			generateMultipleUuids(count, selectedVersion, { name, namespace: ns }),
		);
	}

	function handleVersionChange(version: UuidVersion) {
		setSelectedVersion(version);
		setUuids([]);
	}

	return (
		<div className="mx-auto flex w-full max-w-230 flex-col gap-4">
			{/* [1] UUID card */}
			<div className="rounded-xl border border-border bg-card px-5 py-5 shadow-[0_10px_30px_-16px_rgba(15,15,18,0.16)]">
				<div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-5">
					<div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary md:flex">
						<Fingerprint className="h-5 w-5" strokeWidth={1.75} />
					</div>

					<div className="min-w-0 flex-1">
						<div className="flex min-h-10 items-center" aria-live="polite">
							{uuids.length > 0 ? (
								<span className="break-all font-mono text-lg font-semibold tracking-wide text-foreground md:text-xl">
									{uuids[0]}
								</span>
							) : (
								<span className="text-sm text-muted-foreground">
									Selecione a versão e clique em Gerar
								</span>
							)}
						</div>
						{uuids.length > 1 && (
							<p className="mt-1 text-[11.5px] text-muted-foreground">
								+{uuids.length - 1} UUID
								{uuids.length - 1 > 1 ? "s" : ""} abaixo
							</p>
						)}
					</div>

					<div className="flex justify-center items-center gap-2 max-md:mt-2">
						<Button
							variant="ghost"
							size="icon-sm"
							onClick={handleGenerate}
							aria-label="Gerar novo UUID"
						>
							<RefreshCw className="h-3.5 w-3.5" />
						</Button>
						<CopyButton
							text={uuids[0] ?? ""}
							variant="outline"
							size="sm"
							disabled={uuids.length === 0}
						/>
					</div>
				</div>
			</div>

			{/* [2] Options row */}
			<div className="flex flex-col items-center gap-4 md:justify-center">
				{!needsNameInput && (
					<div className="flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2">
						<span className="text-xs text-muted-foreground">Quantidade</span>
						<div className="flex items-center gap-1.5">
							<button
								type="button"
								onClick={() => setQuantity(Math.max(1, quantity - 1))}
								disabled={quantity <= 1}
								className="flex h-5 w-5 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
								aria-label="Diminuir quantidade"
							>
								<Minus className="h-2.5 w-2.5" />
							</button>
							<span className="w-6 text-center font-mono text-sm font-semibold tabular-nums">
								{quantity}
							</span>
							<button
								type="button"
								onClick={() => setQuantity(Math.min(100, quantity + 1))}
								disabled={quantity >= 100}
								className="flex h-5 w-5 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
								aria-label="Aumentar quantidade"
							>
								<Plus className="h-2.5 w-2.5" />
							</button>
						</div>
					</div>
				)}
				<div className="grid grid-cols-2 md:flex gap-2 max-sm:w-full">
					{VERSIONS.map(({ value, label }) => (
						<ToggleChip
							key={value}
							label={`UUID ${label}`}
							active={selectedVersion === value}
							onClick={() => handleVersionChange(value)}
						/>
					))}
				</div>
			</div>

			{/* [3] v3/v5 form card */}
			{needsNameInput && (
				<div className="flex flex-col gap-4 rounded-lg border border-border bg-card px-5 py-4">
					<div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
						<span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
							Parâmetros
						</span>
						<span className="text-[11px] text-muted-foreground">
							Mesmo namespace + nome sempre gera o mesmo UUID
						</span>
					</div>

					<div className="flex flex-col gap-2">
						<Label className="text-xs">Namespace</Label>
						<div className="flex flex-wrap gap-2">
							{NAMESPACES.map(({ value, label }) => (
								<ToggleChip
									key={value}
									label={label}
									active={namespaceType === value}
									onClick={() => setNamespaceType(value)}
								/>
							))}
						</div>
						{namespaceType !== "custom" && (
							<p className="font-mono text-[11px] text-muted-foreground">
								{NAMESPACE_VALUES[namespaceType]}
							</p>
						)}
					</div>

					{namespaceType === "custom" && (
						<div className="flex flex-col gap-1.5">
							<Label htmlFor="uuid-namespace" className="text-xs">
								UUID do namespace
							</Label>
							<Input
								id="uuid-namespace"
								type="text"
								value={customNamespace}
								onChange={(e) => setCustomNamespace(e.target.value)}
								placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
								className="font-mono"
							/>
						</div>
					)}

					<div className="flex flex-col gap-1.5">
						<Label htmlFor="uuid-name" className="text-xs">
							Nome
						</Label>
						<Input
							id="uuid-name"
							type="text"
							value={name}
							onChange={(e) => setName(e.target.value)}
							placeholder="Digite o nome para gerar o UUID"
							onKeyDown={(e) => {
								if (e.key === "Enter") handleGenerate();
							}}
						/>
					</div>

					<Button
						size="sm"
						onClick={handleGenerate}
						className="self-start gap-1.5"
					>
						<RefreshCw className="h-3 w-3" />
						Gerar UUID
					</Button>
				</div>
			)}

			{/* [4] Results pane */}
			{uuids.length > 1 && (
				<div className="overflow-hidden rounded-lg border border-border bg-card">
					<PaneHeader
						title="Resultados"
						badge={
							<span className="rounded border border-border bg-muted px-1.5 py-px font-mono text-[10px] text-muted-foreground">
								{uuids.length}
							</span>
						}
						actions={
							<CopyButton
								text={uuids.join("\n")}
								label="Copiar todos"
								size="sm"
								variant="ghost"
							/>
						}
					/>
					<ul className="max-h-72 divide-y divide-border overflow-y-auto">
						{uuids.map((uuid, i) => (
							<li
								// biome-ignore lint/suspicious/noArrayIndexKey: UUIDs v3/v5 podem ser idênticos; posição é a identidade correta
								key={i}
								className="flex items-center justify-between gap-2 px-4 py-2.5"
							>
								<span className="truncate font-mono text-xs text-foreground">
									{uuid}
								</span>
								<CopyButton
									text={uuid}
									iconOnly
									variant="ghost"
									size="icon-sm"
								/>
							</li>
						))}
					</ul>
				</div>
			)}

			{/* [5] Stats row */}
			<div className="grid grid-cols-2 overflow-hidden rounded-lg border border-border divide-x divide-y divide-border md:grid-cols-4 md:divide-y-0">
				{VERSION_STATS[selectedVersion].map(([label, value]) => (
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
