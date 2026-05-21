"use client";

import { Eye, EyeOff, Lock, Minus, Plus, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PasswordConfig = {
	length: number;
	uppercase: boolean;
	lowercase: boolean;
	numbers: boolean;
	symbols: boolean;
	excludeAmbiguous: boolean;
};

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";
const AMBIGUOUS = "O0l1I";

const DEFAULT_CONFIG: PasswordConfig = {
	length: 16,
	uppercase: true,
	lowercase: true,
	numbers: true,
	symbols: false,
	excludeAmbiguous: false,
};

function buildPassword(config: PasswordConfig): string {
	const filter = (s: string) =>
		config.excludeAmbiguous
			? s
					.split("")
					.filter((c) => !AMBIGUOUS.includes(c))
					.join("")
			: s;

	const charsets: string[] = [];
	if (config.uppercase) {
		const s = filter(UPPERCASE);
		if (s) charsets.push(s);
	}
	if (config.lowercase) {
		const s = filter(LOWERCASE);
		if (s) charsets.push(s);
	}
	if (config.numbers) {
		const s = filter(NUMBERS);
		if (s) charsets.push(s);
	}
	if (config.symbols) charsets.push(SYMBOLS);

	if (charsets.length === 0) return "";

	const combined = charsets.join("");

	const guaranteed = charsets.map((charset) => {
		const arr = new Uint32Array(1);
		crypto.getRandomValues(arr);
		return charset[arr[0] % charset.length] as string;
	});

	const remaining = Math.max(0, config.length - guaranteed.length);
	const rest = Array.from({ length: remaining }, () => {
		const arr = new Uint32Array(1);
		crypto.getRandomValues(arr);
		return combined[arr[0] % combined.length] as string;
	});

	const allChars = [...guaranteed, ...rest];
	for (let i = allChars.length - 1; i > 0; i--) {
		const arr = new Uint32Array(1);
		crypto.getRandomValues(arr);
		const j = arr[0] % (i + 1);
		[allChars[i], allChars[j]] = [allChars[j] as string, allChars[i] as string];
	}

	return allChars.join("");
}

function calculateEntropy(password: string): number {
	if (!password) return 0;
	let charsetSize = 0;
	if (/[a-z]/.test(password)) charsetSize += 26;
	if (/[A-Z]/.test(password)) charsetSize += 26;
	if (/[0-9]/.test(password)) charsetSize += 10;
	if (/[^a-zA-Z0-9]/.test(password)) charsetSize += 32;
	if (charsetSize === 0) return 0;
	return password.length * Math.log2(charsetSize);
}

type StrengthLevel = {
	label: string;
	level: number;
	barClass: string;
	textClass: string;
};

function getStrengthLevel(entropy: number): StrengthLevel {
	if (entropy < 28)
		return {
			label: "Muito fraca",
			level: 1,
			barClass: "bg-destructive",
			textClass: "text-destructive",
		};
	if (entropy < 36)
		return {
			label: "Fraca",
			level: 2,
			barClass: "bg-warning",
			textClass: "text-warning",
		};
	if (entropy < 60)
		return {
			label: "Razoável",
			level: 3,
			barClass: "bg-muted-foreground",
			textClass: "text-muted-foreground",
		};
	if (entropy < 80)
		return {
			label: "Forte",
			level: 4,
			barClass: "bg-success",
			textClass: "text-success",
		};
	return {
		label: "Muito forte",
		level: 5,
		barClass: "bg-success",
		textClass: "text-success",
	};
}

function formatBreakTime(entropy: number): string {
	const attemptsPerSecond = 1e10;
	const totalCombinations = 2 ** entropy;
	const seconds = totalCombinations / attemptsPerSecond;

	if (seconds < 1) return "Instantâneo";
	if (seconds < 60) return `${Math.round(seconds)} segundos`;
	if (seconds < 3600) return `${Math.round(seconds / 60)} minutos`;
	if (seconds < 86400) return `${Math.round(seconds / 3600)} horas`;
	if (seconds < 31536000) return `${Math.round(seconds / 86400)} dias`;
	if (seconds < 31536000 * 1000)
		return `${Math.round(seconds / 31536000)} anos`;
	if (seconds < 31536000 * 1e6)
		return `${(seconds / 31536000 / 1000).toFixed(0)} mil anos`;
	if (seconds < 31536000 * 1e9)
		return `${(seconds / 31536000 / 1e6).toFixed(0)} milhões de anos`;
	return "Séculos+";
}

function ColoredPassword({ text, show }: { text: string; show: boolean }) {
	if (!show) {
		return (
			<span className="font-mono text-2xl font-semibold tracking-wide text-foreground select-none md:text-3xl">
				{"•".repeat(text.length)}
			</span>
		);
	}
	return (
		<span
			className="break-all font-mono text-2xl font-semibold tracking-wide md:text-3xl"
			style={{ fontVariantLigatures: "none" }}
		>
			{text.split("").map((ch, i) => {
				const cls = /[0-9]/.test(ch)
					? "text-[oklch(0.55_0.18_25)]"
					: /[^a-zA-Z0-9]/.test(ch)
						? "text-[oklch(0.50_0.18_290)]"
						: "text-foreground";
				return (
					// biome-ignore lint/suspicious/noArrayIndexKey: caracteres podem se repetir, posição é a identidade correta
					<span key={i} className={cls}>
						{ch}
					</span>
				);
			})}
		</span>
	);
}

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

export function PasswordGenerator() {
	const [config, setConfig] = useState<PasswordConfig>(DEFAULT_CONFIG);
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(true);

	const charsetCount = [
		config.uppercase,
		config.lowercase,
		config.numbers,
		config.symbols,
	].filter(Boolean).length;
	const isValid = charsetCount > 0;

	const entropy = calculateEntropy(password);
	const strength = getStrengthLevel(entropy);
	const breakTime = formatBreakTime(entropy);

	useEffect(() => {
		if (!isValid) {
			setPassword("");
			return;
		}
		setPassword(buildPassword(config));
	}, [config, isValid]);

	function generate() {
		if (!isValid) return;
		setPassword(buildPassword(config));
	}

	function setOpt<K extends keyof PasswordConfig>(
		key: K,
		value: PasswordConfig[K],
	) {
		setConfig((prev) => ({ ...prev, [key]: value }));
	}

	return (
		<div className="flex flex-col gap-4 mx-auto w-full max-w-230">
			{/* [1] Password card */}
			<div className="rounded-xl border border-border bg-card px-5 py-5 shadow-[0_10px_30px_-16px_rgba(15,15,18,0.16)]">
				<div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-5">
					<div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary md:flex">
						<Lock className="h-5 w-5" strokeWidth={1.75} />
					</div>

					<div className="min-w-0 flex-1">
						<div className="flex min-h-10 items-center" aria-live="polite">
							{isValid ? (
								<ColoredPassword text={password} show={showPassword} />
							) : (
								<span className="text-sm text-muted-foreground">
									Selecione ao menos um tipo de caractere
								</span>
							)}
						</div>
						{isValid && (
							<div className="mt-2 flex items-center gap-2">
								<div className="flex flex-1 gap-0.5" style={{ maxWidth: 160 }}>
									{[1, 2, 3, 4, 5].map((i) => (
										<div
											key={i}
											className={cn(
												"h-1 flex-1 rounded-full transition-colors",
												i <= strength.level ? strength.barClass : "bg-border",
											)}
										/>
									))}
								</div>
								<span
									className={cn(
										"text-[11.5px] font-semibold",
										strength.textClass,
									)}
								>
									{strength.label} · {Math.round(entropy)} bits
								</span>
							</div>
						)}
					</div>

					<div className="flex justify-center items-center gap-2 max-md:mt-2">
						<Button
							variant="ghost"
							size="icon-sm"
							onClick={() => setShowPassword((v) => !v)}
							aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
						>
							{showPassword ? (
								<EyeOff className="h-3.5 w-3.5" />
							) : (
								<Eye className="h-3.5 w-3.5" />
							)}
						</Button>
						<Button
							variant="ghost"
							size="icon-sm"
							onClick={generate}
							aria-label="Gerar nova senha"
						>
							<RefreshCw className="h-3.5 w-3.5" />
						</Button>
						<CopyButton
							text={password}
							variant="outline"
							size="sm"
							disabled={!isValid}
						/>
					</div>
				</div>
			</div>
			<div className="flex flex-col items-center gap-4 md:justify-center">
				<div className="flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2">
					<span className="text-xs text-muted-foreground">Comprimento</span>
					<div className="flex items-center gap-1.5">
						<button
							type="button"
							onClick={() => setOpt("length", Math.max(4, config.length - 1))}
							disabled={config.length <= 4}
							className="flex h-5 w-5 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
							aria-label="Diminuir comprimento"
						>
							<Minus className="h-2.5 w-2.5" />
						</button>
						<span className="w-6 text-center font-mono text-sm font-semibold tabular-nums">
							{config.length}
						</span>
						<button
							type="button"
							onClick={() => setOpt("length", Math.min(64, config.length + 1))}
							disabled={config.length >= 64}
							className="flex h-5 w-5 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
							aria-label="Aumentar comprimento"
						>
							<Plus className="h-2.5 w-2.5" />
						</button>
					</div>
				</div>

				<div className="grid grid-cols-2 md:flex gap-2 max-sm:w-full">
					<ToggleChip
						label="Maiúsculas"
						active={config.uppercase}
						onClick={() => setOpt("uppercase", !config.uppercase)}
					/>
					<ToggleChip
						label="Minúsculas"
						active={config.lowercase}
						onClick={() => setOpt("lowercase", !config.lowercase)}
					/>
					<ToggleChip
						label="Números"
						active={config.numbers}
						onClick={() => setOpt("numbers", !config.numbers)}
					/>
					<ToggleChip
						label="Símbolos"
						active={config.symbols}
						onClick={() => setOpt("symbols", !config.symbols)}
					/>
					<ToggleChip
						label="Excluir ambíguos"
						active={config.excludeAmbiguous}
						onClick={() => setOpt("excludeAmbiguous", !config.excludeAmbiguous)}
					/>
				</div>
			</div>

			{/* [3] Stats row */}
			<div className="grid grid-cols-2 overflow-hidden rounded-lg border border-border divide-x divide-y divide-border md:grid-cols-4 md:divide-y-0">
				{(
					[
						["Caracteres", String(config.length)],
						["Entropia", `${Math.round(entropy)} bits`],
						[
							"Variedade",
							`${charsetCount} conjunto${charsetCount !== 1 ? "s" : ""}`,
						],
						["Quebra (offline)", breakTime],
					] as [string, string][]
				).map(([label, value]) => (
					<div key={label} className="bg-card px-4 py-3">
						<div className="text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
							{label}
						</div>
						<div className="mt-1 text-base font-bold tabular-nums text-foreground">
							{value}
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
