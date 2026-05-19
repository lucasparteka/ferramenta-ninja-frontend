"use client";

import { Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { LayoutC } from "@/components/shared/layout-c";
import { OptionSwitch } from "@/components/shared/option-switch";
import { PaneHeader } from "@/components/shared/pane-header";
import { StatusBar } from "@/components/shared/status-bar";
import { Button } from "@/components/ui/button";
import { decodeJWT } from "@/lib/crypto/jwt";

type Format = "pretty" | "compact";

export function JWTDecoder() {
	const [token, setToken] = useState("");
	const [format, setFormat] = useState<Format>("pretty");

	const result = useMemo(
		() => (token.trim() ? decodeJWT(token.trim()) : null),
		[token],
	);

	const indent = format === "pretty" ? 2 : 0;

	function prettyJson(obj: Record<string, unknown>): string {
		return JSON.stringify(obj, null, indent);
	}

	const parts = token.trim().split(".");
	const hasThreeParts = parts.length === 3 && parts.every((p) => p.length > 0);

	const statusValue = result?.valid
		? "Válido"
		: result
			? "Inválido"
			: "Aguardando";

	return (
		<LayoutC
			toolbar={
				<>
					<div className="flex items-center gap-2">
						<span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
							Formato
						</span>
						<OptionSwitch
							options={[
								{ label: "Formatado", value: "pretty" },
								{ label: "Compacto", value: "compact" },
							]}
							value={format}
							onChange={(v) => setFormat(v as Format)}
							size="sm"
						/>
					</div>
					<span className="font-mono text-[11px] text-muted-foreground">
						JWT
					</span>
				</>
			}
			left={
				<>
					<PaneHeader
						title="Token JWT"
						actions={
							<Button
								variant="ghost"
								size="icon-sm"
								onClick={() => setToken("")}
								disabled={!token}
								aria-label="Limpar token"
							>
								<Trash2 className="h-3.5 w-3.5" />
							</Button>
						}
					/>
					<textarea
						value={token}
						onChange={(e) => setToken(e.target.value)}
						placeholder="Cole o token JWT aqui..."
						className="flex-1 min-h-70 resize-none bg-transparent p-3 font-mono text-sm text-foreground leading-relaxed placeholder:text-muted-foreground focus:outline-none"
						spellCheck={false}
						aria-label="Token JWT"
					/>
					{hasThreeParts && (
						<div className="border-t border-border p-3">
							<p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
								Partes
							</p>
							<p className="font-mono text-[11px] break-all leading-relaxed">
								<span className="text-primary/80">
									{parts[0].length > 24
										? `${parts[0].slice(0, 24)}…`
										: parts[0]}
								</span>
								<span className="text-muted-foreground">.</span>
								<span className="text-success/80">
									{parts[1].length > 24
										? `${parts[1].slice(0, 24)}…`
										: parts[1]}
								</span>
								<span className="text-muted-foreground">.</span>
								<span className="text-warning/80">
									{parts[2].length > 16
										? `${parts[2].slice(0, 16)}…`
										: parts[2]}
								</span>
							</p>
						</div>
					)}
				</>
			}
			right={
				<>
					<PaneHeader title="Decodificado" />
					<div className="flex-1 min-h-70 bg-muted/20">
						{!result && (
							<p className="p-3 text-xs text-muted-foreground">
								Cole um token JWT para decodificar.
							</p>
						)}

						{result && !result.valid && (
							<div
								role="alert"
								className="m-3 rounded-md bg-destructive/10 border border-destructive/20 p-3"
							>
								<p className="text-xs text-destructive font-mono">
									{result.error}
								</p>
							</div>
						)}

						{result?.valid && (
							<div className="divide-y divide-border">
								<div className="p-3 space-y-1.5">
									<div className="flex items-center justify-between">
										<h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
											Header
										</h3>
										<CopyButton
											text={prettyJson(result.header)}
											size="xs"
											variant="ghost"
											iconOnly
											aria-label="Copiar header"
										/>
									</div>
									<pre className="font-mono text-xs text-foreground bg-card rounded border border-border p-2 overflow-x-auto select-all whitespace-pre-wrap break-all">
										{prettyJson(result.header)}
									</pre>
								</div>

								<div className="p-3 space-y-1.5">
									<div className="flex items-center justify-between">
										<h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
											Payload
										</h3>
										<CopyButton
											text={prettyJson(result.payload)}
											size="xs"
											variant="ghost"
											iconOnly
											aria-label="Copiar payload"
										/>
									</div>
									<pre className="font-mono text-xs text-foreground bg-card rounded border border-border p-2 overflow-x-auto select-all whitespace-pre-wrap break-all">
										{prettyJson(result.payload)}
									</pre>

									{result.isExpired && (
										<div className="rounded border border-warning-line bg-warning-surface px-2 py-1.5">
											<p className="text-xs text-warning">
												Token expirado · exp:{" "}
												{result.expiresAt?.toLocaleString("pt-BR")}
											</p>
										</div>
									)}
									{result.expiresAt && !result.isExpired && (
										<p className="text-[11px] text-muted-foreground font-mono">
											Expira em: {result.expiresAt.toLocaleString("pt-BR")}
										</p>
									)}
									{result.issuedAt && (
										<p className="text-[11px] text-muted-foreground font-mono">
											Emitido em: {result.issuedAt.toLocaleString("pt-BR")}
										</p>
									)}
								</div>

								<div className="p-3 space-y-1.5">
									<div className="flex items-center justify-between">
										<h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
											Assinatura
										</h3>
										<CopyButton
											text={result.signature}
											size="xs"
											variant="ghost"
											iconOnly
											aria-label="Copiar assinatura"
										/>
									</div>
									<p className="font-mono text-[11px] text-muted-foreground break-all">
										{result.signature.length > 48
											? `${result.signature.slice(0, 48)}…`
											: result.signature}
									</p>
									<p className="text-[11px] text-muted-foreground">
										Não decodificada — é um hash criptográfico.
									</p>
								</div>
							</div>
						)}
					</div>
				</>
			}
			footer={
				<StatusBar
					items={[
						{ label: "", value: statusValue, mono: false },
						{
							label: "Algoritmo",
							value: result?.valid ? result.algorithm : "—",
							mono: true,
						},
						{
							label: "Expira",
							value:
								result?.valid && result.expiresAt
									? result.expiresAt.toLocaleDateString("pt-BR")
									: "—",
							mono: true,
						},
						{
							label: "Partes",
							value: result?.valid ? "3" : "—",
							mono: true,
						},
					]}
				/>
			}
		/>
	);
}
