"use client";

import { CarFront, Copy, Loader2, Motorbike, Truck } from "lucide-react";
import { ResultSheet } from "@/components/shared/result-sheet";
import { Button } from "@/components/ui/button";
import type { FipePrice, VehicleType } from "@/lib/fipe/client";
import { cn } from "@/lib/utils";

type FipeResultHeroProps = {
	price?: FipePrice | null;
	vehicleType: VehicleType;
	loading?: boolean;
};

const VehicleIcon = {
	carros: CarFront,
	motos: Motorbike,
	caminhoes: Truck,
};

const VehicleLabel = {
	carros: "Carro",
	motos: "Moto",
	caminhoes: "Caminhão",
};

export function FipeResultHero({
	price,
	vehicleType,
	loading = false,
}: FipeResultHeroProps) {
	const Icon = VehicleIcon[vehicleType];
	const isPlaceholder = !price;

	function handleCopy() {
		if (price?.valor) {
			navigator.clipboard.writeText(price.valor);
		}
	}

	return (
		<div className="flex flex-col h-full">
			{/* Header bar */}
			<div className="flex items-center gap-4 border-b border-border bg-muted/30 px-5 py-4 sm:px-6 sm:py-5">
				<div
					className={cn(
						"flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border border-border bg-card",
					)}
				>
					<Icon
						className="h-6 w-6 text-muted-foreground"
						data-testid="vehicle-icon"
					/>
				</div>
				<div className="min-w-0 flex-1">
					{isPlaceholder ? (
						<div className="flex items-center gap-2">
							<span className="rounded bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
								{VehicleLabel[vehicleType]}
							</span>
						</div>
					) : (
						<div className="flex flex-wrap items-center gap-2">
							<span className="rounded bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
								{VehicleLabel[vehicleType]} · {price.anoModelo}
							</span>
						</div>
					)}
					<div className="mt-1 text-sm font-bold text-foreground">
						{price?.marca ?? "—"}
					</div>
					<div className="mt-0.5 text-xs text-muted-foreground truncate">
						{price?.modelo ?? "Selecione um veículo"}
						{price && (
							<span>
								{" · "}
								{price.combustivel}
							</span>
						)}
					</div>
				</div>
				{price && (
					<span className="shrink-0 rounded bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground">
						cod {price.codigoFipe}
					</span>
				)}
			</div>

			{/* Price area */}
			<div className="flex-1 flex flex-col justify-center px-5 py-6 sm:px-6 sm:py-8">
				{loading && (
					<div className="absolute inset-0 flex items-center justify-center bg-card/60 z-10">
						<Loader2
							className="h-6 w-6 animate-spin text-muted-foreground"
							data-testid="loader-icon"
						/>
					</div>
				)}

				<div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
					Preço médio FIPE
				</div>
				<div className="mt-2 flex items-baseline gap-1">
					<span className="text-lg font-semibold text-muted-foreground">
						R$
					</span>
					<span className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
						{price ? price.valor.replace("R$ ", "") : "—"}
					</span>
				</div>
				<div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
					{price ? (
						<span>Referência: {price.mesReferencia}</span>
					) : (
						<span>—</span>
					)}
				</div>
			</div>

			{/* Result details — only when price exists */}
			{price && (
				<div className="border-t border-border">
					<ResultSheet
						variant="grid"
						cols={2}
						sections={[
							{
								title: "Identificação",
								rows: [
									{
										label: "Ano do modelo",
										value: String(price.anoModelo),
										mono: true,
									},
									{
										label: "Combustível",
										value: price.combustivel,
									},
									{
										label: "Sigla",
										value: price.siglaCombustivel,
										mono: true,
									},
								],
							},
							{
								title: "Código FIPE",
								rows: [
									{
										label: "Código",
										value: price.codigoFipe,
										mono: true,
									},
									{
										label: "Tipo",
										value:
											price.tipoVeiculo === 1
												? "Carro"
												: price.tipoVeiculo === 2
													? "Moto"
													: "Caminhão",
									},
								],
							},
						]}
					/>
				</div>
			)}

			{/* Footer */}
			<div className="flex items-center gap-3 border-t border-border bg-muted/30 px-5 py-3 sm:px-6">
				<span className="flex-1 text-[11px] text-muted-foreground">
					Valor de referência. Preço final depende de estado, ano modelo e
					opcionais.
				</span>
				<Button
					variant="outline"
					size="sm"
					className="gap-1.5 text-xs"
					onClick={handleCopy}
					disabled={!price}
				>
					<Copy className="h-3 w-3" />
					Copiar
				</Button>
			</div>
		</div>
	);
}
