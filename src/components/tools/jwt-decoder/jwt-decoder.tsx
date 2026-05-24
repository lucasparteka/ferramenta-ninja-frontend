"use client";

import { Check, Loader2, PenLine, Shield, Trash2 } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { PaneHeader } from "@/components/shared/pane-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { decodeJWT } from "@/lib/crypto/jwt";
import { verifyJWTSignature } from "@/lib/crypto/jwt-verify";
import type { VerifyResult } from "@/lib/crypto/jwt-verify";
import { HighlightedJson } from "./highlighted-json";

export function JWTDecoder() {
	const [token, setToken] = useState("");
	const [editing, setEditing] = useState(false);
	const [secret, setSecret] = useState("");
	const [verifyResult, setVerifyResult] = useState<VerifyResult | null>(null);
	const [verifying, setVerifying] = useState(false);

	const result = useMemo(
		() => (token.trim() ? decodeJWT(token.trim()) : null),
		[token],
	);

	const parts = token.trim().split(".");
	const hasThreeParts = parts.length === 3 && parts.every((p) => p.length > 0);

	const handleVerify = useCallback(async () => {
		if (!token.trim() || !secret) return;
		setVerifying(true);
		setVerifyResult(null);
		try {
			const res = await verifyJWTSignature(token.trim(), secret);
			setVerifyResult(res);
		} finally {
			setVerifying(false);
		}
	}, [token, secret]);

	const handleClear = useCallback(() => {
		setToken("");
		setSecret("");
		setVerifyResult(null);
	}, []);

	return (
		<div className="flex flex-col gap-3">
			<div className="rounded-lg border border-border bg-card overflow-hidden">
				<PaneHeader
					title="Token JWT"
					actions={
						<div className="flex items-center gap-2">
							<div className="flex items-center gap-3 text-[11px] text-muted-foreground">
								<span className="flex items-center gap-1">
									<span className="w-2 h-2 rounded-sm bg-rose-500/70" />
									cabeçalho
								</span>
								<span className="flex items-center gap-1">
									<span className="w-2 h-2 rounded-sm bg-violet-500/70" />
									payload
								</span>
								<span className="flex items-center gap-1">
									<span className="w-2 h-2 rounded-sm bg-teal-500/70" />
									assinatura
								</span>
							</div>
							<CopyButton
								text={token}
								size="xs"
								variant="ghost"
								iconOnly
								aria-label="Copiar token"
							/>
							<Button
								variant="ghost"
								size="icon-xs"
								onClick={handleClear}
								disabled={!token}
								aria-label="Limpar token"
							>
								<Trash2 className="h-3 w-3" />
							</Button>
						</div>
					}
				/>
				{hasThreeParts && !editing ? (
					<div className="flex flex-col">
						<div
							className="p-3 font-mono text-sm leading-relaxed select-all"
							style={{ wordBreak: "break-all" }}
							onDoubleClick={() => setEditing(true)}
							onKeyDown={(e) => {
								if (e.key === "Enter" || e.key === " ") {
									e.preventDefault();
									setEditing(true);
								}
							}}
							role="button"
							tabIndex={0}
							title="Duplo clique para editar"
						>
							<span className="text-rose-600 dark:text-rose-400">
								{parts[0]}
							</span>
							<span className="text-muted-foreground/40">.</span>
							<span className="text-violet-600 dark:text-violet-400">
								{parts[1]}
							</span>
							<span className="text-muted-foreground/40">.</span>
							<span className="text-teal-600 dark:text-teal-400">
								{parts[2]}
							</span>
						</div>
						<div className="flex items-center justify-between border-t border-border px-3 py-1.5">
							<span className="text-[10px] text-muted-foreground">
								Token com {token.length} caracteres
							</span>
							<Button
								variant="ghost"
								size="icon-xs"
								onClick={() => setEditing(true)}
								aria-label="Editar token"
							>
								<PenLine className="h-3 w-3" />
							</Button>
						</div>
					</div>
				) : (
					<>
						<textarea
							value={token}
							onChange={(e) => {
								setToken(e.target.value);
								setEditing(false);
							}}
							placeholder="Cole o token JWT aqui..."
							className="w-full min-h-28 resize-none bg-transparent p-3 font-mono text-sm text-foreground leading-relaxed placeholder:text-muted-foreground focus:outline-none"
							spellCheck={false}
							aria-label="Token JWT"
						/>
						{hasThreeParts && (
							<div className="border-t border-border px-3 py-1.5 flex items-center justify-between">
								<span className="text-[10px] text-muted-foreground">
									Token com {token.length} caracteres
								</span>
								<Button
									variant="ghost"
									size="icon-xs"
									onClick={() => setEditing(true)}
									aria-label="Ver token colorido"
								>
									<Shield className="h-3 w-3" />
								</Button>
							</div>
						)}
					</>
				)}
			</div>

			{!result && (
				<div className="rounded-lg border border-border bg-card p-6 text-center">
					<p className="text-sm text-muted-foreground">
						Cole um token JWT para decodificar.
					</p>
				</div>
			)}

			{result && !result.valid && (
				<div
					role="alert"
					className="rounded-lg border border-destructive/20 bg-destructive/10 p-3"
				>
					<p className="text-xs text-destructive font-mono">{result.error}</p>
				</div>
			)}

			{result?.valid && (
				<div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr_1fr] gap-3">
					<div className="rounded-lg border border-border bg-card overflow-hidden flex flex-col">
						<div className="flex items-center gap-2 px-3 py-2.5 border-b border-border">
							<span className="w-2 h-2 rounded-sm bg-rose-500/70 shrink-0" />
							<span className="text-[11px] font-semibold uppercase tracking-wider text-foreground">
								Cabeçalho
							</span>
							<div className="flex-1" />
							<CopyButton
								text={JSON.stringify(result.header, null, 2)}
								size="xs"
								variant="ghost"
								iconOnly
								aria-label="Copiar header"
							/>
						</div>
						<div className="p-3 flex-1">
							<HighlightedJson text={JSON.stringify(result.header, null, 2)} />
						</div>
						<div className="border-t border-border px-3 py-2.5 space-y-1.5">
							<div className="flex items-center justify-between">
								<span className="text-[11px] text-muted-foreground">
									Algoritmo
								</span>
								<span className="font-mono text-xs font-semibold text-foreground">
									{result.algorithm}
								</span>
							</div>
							{result.kid && (
								<div className="flex items-center justify-between">
									<span className="text-[11px] text-muted-foreground">
										Key ID
									</span>
									<span className="font-mono text-xs font-semibold text-foreground">
										{result.kid}
									</span>
								</div>
							)}
						</div>
					</div>

					<div className="rounded-lg border border-border bg-card overflow-hidden flex flex-col">
						<div className="flex items-center gap-2 px-3 py-2.5 border-b border-border">
							<span className="w-2 h-2 rounded-sm bg-violet-500/70 shrink-0" />
							<span className="text-[11px] font-semibold uppercase tracking-wider text-foreground">
								Payload
							</span>
							<span className="text-[10px] font-medium text-muted-foreground bg-muted px-1.5 py-0.5 rounded-full leading-none">
								{result.claimCount}{" "}
								{result.claimCount === 1 ? "claim" : "claims"}
							</span>
							<div className="flex-1" />
							{result.isExpired ? (
								<span className="text-[10px] font-semibold text-destructive bg-destructive/10 px-1.5 py-0.5 rounded-full leading-none">
									Expirado
								</span>
							) : (
								<span className="text-[10px] font-semibold text-success bg-success/10 px-1.5 py-0.5 rounded-full leading-none">
									Válido
								</span>
							)}
							<CopyButton
								text={JSON.stringify(result.payload, null, 2)}
								size="xs"
								variant="ghost"
								iconOnly
								aria-label="Copiar payload"
							/>
						</div>
						<div className="p-3 flex-1">
							<HighlightedJson text={JSON.stringify(result.payload, null, 2)} />
						</div>
						<div className="border-t border-border px-3 py-2.5 space-y-1">
							{result.issuedAt && (
								<div className="flex items-center justify-between">
									<span className="text-[11px] text-muted-foreground">
										Emitido em
									</span>
									<span className="font-mono text-xs text-foreground">
										{result.issuedAt.toLocaleString("pt-BR")}
									</span>
								</div>
							)}
							{result.expiresAt && (
								<div className="flex items-center justify-between">
									<span className="text-[11px] text-muted-foreground">
										{result.isExpired ? "Expirado em" : "Expira em"}
									</span>
									<span
										className={`font-mono text-xs ${result.isExpired ? "text-destructive" : "text-foreground"}`}
									>
										{result.expiresAt.toLocaleString("pt-BR")}
									</span>
								</div>
							)}
						</div>
					</div>

					<div className="rounded-lg border border-border bg-card overflow-hidden flex flex-col">
						<div className="flex items-center gap-2 px-3 py-2.5 border-b border-border">
							<span className="w-2 h-2 rounded-sm bg-teal-500/70 shrink-0" />
							<span className="text-[11px] font-semibold uppercase tracking-wider text-foreground">
								Assinatura
							</span>
							<div className="flex-1" />
							<CopyButton
								text={result.signature}
								size="xs"
								variant="ghost"
								iconOnly
								aria-label="Copiar assinatura"
							/>
						</div>
						<div className="p-3">
							<p className="font-mono text-xs text-teal-600 dark:text-teal-400 break-all select-all">
								{result.signature.length > 48
									? `${result.signature.slice(0, 48)}…`
									: result.signature}
							</p>
						</div>
						<div className="border-t border-border" />
						<div className="p-3 space-y-2">
							<p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
								Verificar com segredo
							</p>
							<Input
								type="password"
								value={secret}
								onChange={(e) => setSecret(e.target.value)}
								placeholder="Segredo compartilhado"
								aria-label="Segredo para verificação"
								className="font-mono text-xs h-8"
							/>
							<Button
								variant="default"
								size="sm"
								className="w-full gap-1.5"
								onClick={handleVerify}
								disabled={!token || !secret || verifying}
							>
								{verifying ? (
									<Loader2 className="h-3.5 w-3.5 animate-spin" />
								) : (
									<Shield className="h-3.5 w-3.5" />
								)}
								{verifying ? "Verificando…" : "Verificar assinatura"}
							</Button>
							{verifyResult && (
								<div
									className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold w-fit ${
										verifyResult.valid
											? "bg-success/10 text-success"
											: "bg-destructive/10 text-destructive"
									}`}
								>
									{verifyResult.valid ? (
										<Check className="h-3 w-3" />
									) : (
										<span className="h-1.5 w-1.5 rounded-full bg-current shrink-0" />
									)}
									{verifyResult.valid
										? `HMAC ${verifyResult.algorithm} válido`
										: verifyResult.error}
								</div>
							)}
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
