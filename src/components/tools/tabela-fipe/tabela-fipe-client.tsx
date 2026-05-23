"use client";

import { AlertTriangle, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { OptionSwitch } from "@/components/shared/option-switch";
import { Button } from "@/components/ui/button";
import {
	type FipeBrand,
	type FipeModel,
	type FipePrice,
	type FipeYear,
	fetchBrands,
	fetchModels,
	fetchPrice,
	fetchYears,
	type VehicleType,
} from "@/lib/fipe/client";
import { FipeResultHero } from "./fipe-result-hero";
import { FipeStep } from "./fipe-step";

const TYPES: { value: VehicleType; label: string }[] = [
	{ value: "carros", label: "Carros" },
	{ value: "motos", label: "Motos" },
	{ value: "caminhoes", label: "Caminhões" },
];

type QueryState =
	| { kind: "idle" }
	| { kind: "loading" }
	| { kind: "result"; data: FipePrice }
	| { kind: "error"; message: string };

export function TabelaFipeClient() {
	const [type, setType] = useState<VehicleType>("carros");
	const [brands, setBrands] = useState<FipeBrand[]>([]);
	const [brandCode, setBrandCode] = useState("");
	const [models, setModels] = useState<FipeModel[]>([]);
	const [modelCode, setModelCode] = useState("");
	const [years, setYears] = useState<FipeYear[]>([]);
	const [yearCode, setYearCode] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [state, setState] = useState<QueryState>({ kind: "idle" });

	// Step loading states
	const [loadingStep, setLoadingStep] = useState<
		"brands" | "models" | "years" | "price" | null
	>(null);

	// Fetch brands when type changes
	useEffect(() => {
		setError(null);
		setBrandCode("");
		setModels([]);
		setModelCode("");
		setYears([]);
		setYearCode("");
		setState({ kind: "idle" });
		setLoadingStep("brands");
		fetchBrands(type)
			.then((data) => setBrands(data))
			.catch(() => setError("Falha ao buscar marcas. Tente novamente."))
			.finally(() => setLoadingStep(null));
	}, [type]);

	// Fetch models when brand changes
	useEffect(() => {
		if (!brandCode) {
			setModels([]);
			setModelCode("");
			setYears([]);
			setYearCode("");
			setState({ kind: "idle" });
			return;
		}
		setError(null);
		setModelCode("");
		setYears([]);
		setYearCode("");
		setState({ kind: "idle" });
		setLoadingStep("models");
		fetchModels(type, brandCode)
			.then((data) => setModels(data))
			.catch(() => setError("Falha ao buscar modelos. Tente novamente."))
			.finally(() => setLoadingStep(null));
	}, [type, brandCode]);

	// Fetch years when model changes
	useEffect(() => {
		if (!modelCode) {
			setYears([]);
			setYearCode("");
			setState({ kind: "idle" });
			return;
		}
		setError(null);
		setYearCode("");
		setState({ kind: "idle" });
		setLoadingStep("years");
		fetchYears(type, brandCode, modelCode)
			.then((data) => setYears(data))
			.catch(() => setError("Falha ao buscar anos. Tente novamente."))
			.finally(() => setLoadingStep(null));
	}, [type, brandCode, modelCode]);

	async function handleSearch() {
		if (!yearCode) return;
		setError(null);
		setLoadingStep("price");
		setState({ kind: "loading" });
		try {
			const data = await fetchPrice(type, brandCode, modelCode, yearCode);
			setState({ kind: "result", data });
		} catch {
			setError("Falha ao consultar preço. Tente novamente.");
			setState({ kind: "idle" });
		} finally {
			setLoadingStep(null);
		}
	}

	const canSearch = Boolean(yearCode) && loadingStep !== "price";

	// Determine step states
	const brandDone = !!brandCode;
	const brandActive = true; // always first step
	const modelDone = !!modelCode;
	const modelActive = brandDone && !modelCode;
	const yearDone = !!yearCode;
	const yearActive = modelDone && !yearCode;

	return (
		<div className="grid grid-cols-1 gap-3 lg:grid-cols-[420px_1fr]">
			{/* Left — Form stepper */}
			<aside className="flex flex-col gap-5 rounded-lg border border-border bg-card overflow-hidden p-5 sm:p-6">
				{/* Type tabs */}
				<OptionSwitch
					options={TYPES}
					value={type}
					onChange={(v) => setType(v as VehicleType)}
					fullWidth
				/>

				{/* Steps */}
				<div className="flex flex-col gap-4">
					<FipeStep
						stepNumber={1}
						label="Marca"
						value={brandCode}
						options={brands.map((b) => ({
							value: b.codigo,
							label: b.nome,
						}))}
						onChange={setBrandCode}
						disabled={brands.length === 0}
						loading={loadingStep === "brands"}
						done={brandDone}
						active={brandActive}
					/>

					<FipeStep
						stepNumber={2}
						label="Modelo"
						value={modelCode}
						options={models.map((m) => ({
							value: String(m.codigo),
							label: m.nome,
						}))}
						onChange={setModelCode}
						disabled={!brandDone || models.length === 0}
						loading={loadingStep === "models"}
						done={modelDone}
						active={modelActive}
					/>

					<FipeStep
						stepNumber={3}
						label="Ano"
						value={yearCode}
						options={years.map((y) => ({
							value: y.codigo,
							label: y.nome,
						}))}
						onChange={setYearCode}
						disabled={!modelDone || years.length === 0}
						loading={loadingStep === "years"}
						done={yearDone}
						active={yearActive}
					/>
				</div>

				{/* Error inside form */}
				{error && (
					<div className="flex items-center gap-2 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-xs text-destructive">
						<AlertTriangle className="h-3.5 w-3.5 shrink-0" />
						{error}
					</div>
				)}

				{/* Spacer + button */}
				<div className="flex-1 min-h-0" />
				<Button
					type="button"
					onClick={handleSearch}
					disabled={!canSearch}
					className="w-full gap-2"
				>
					{loadingStep === "price" ? (
						<Search className="h-4 w-4 animate-pulse" />
					) : (
						<Search className="h-4 w-4" />
					)}
					{loadingStep === "price" ? "Consultando..." : "Consultar preço"}
				</Button>
			</aside>

			{/* Right — Result hero */}
			<div className="relative flex flex-col rounded-lg border border-border bg-card overflow-hidden">
				{state.kind === "result" && (
					<FipeResultHero
						price={state.data}
						vehicleType={type}
						loading={false}
					/>
				)}

				{state.kind === "loading" && (
					<FipeResultHero vehicleType={type} loading={true} />
				)}

				{(state.kind === "idle" || state.kind === "error") && (
					<FipeResultHero vehicleType={type} loading={false} />
				)}
			</div>
		</div>
	);
}
