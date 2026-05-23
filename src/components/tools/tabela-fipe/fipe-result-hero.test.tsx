import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { FipeResultHero } from "./fipe-result-hero";
import type { FipePrice } from "@/lib/fipe/client";

afterEach(() => {
	cleanup();
});

const mockPrice: FipePrice = {
	valor: "R$ 118.345,00",
	marca: "Volkswagen",
	modelo: "Golf 1.4 TSI Comfortline 16V",
	anoModelo: 2020,
	combustivel: "Gasolina",
	codigoFipe: "005340-3",
	mesReferencia: "maio/2026",
	tipoVeiculo: 1,
	siglaCombustivel: "G",
};

describe("FipeResultHero - result mode", () => {
	it("renderiza header com marca e modelo", () => {
		render(<FipeResultHero price={mockPrice} vehicleType="carros" />);
		expect(screen.getByText("Volkswagen")).toBeInTheDocument();
		expect(
			screen.getByText("Golf 1.4 TSI Comfortline 16V"),
		).toBeInTheDocument();
	});

	it("renderiza preço como texto grande", () => {
		render(<FipeResultHero price={mockPrice} vehicleType="carros" />);
		expect(screen.getByText("118.345,00")).toBeInTheDocument();
	});

	it("renderiza referência mensal", () => {
		render(<FipeResultHero price={mockPrice} vehicleType="carros" />);
		expect(screen.getByText(/maio\/2026/i)).toBeInTheDocument();
	});

	it("renderiza ResultSheet com sections corretas", () => {
		render(<FipeResultHero price={mockPrice} vehicleType="carros" />);
		expect(screen.getByText("Identificação")).toBeInTheDocument();
		expect(screen.getByText("Código FIPE")).toBeInTheDocument();
	});

	it("renderiza botão copiar", () => {
		render(<FipeResultHero price={mockPrice} vehicleType="carros" />);
		expect(screen.getByRole("button", { name: /copiar/i })).toBeInTheDocument();
	});

	it("usa ícone Car para carros", () => {
		render(<FipeResultHero price={mockPrice} vehicleType="carros" />);
		expect(screen.getByTestId("vehicle-icon")).toHaveClass("lucide-car");
	});

	it("usa ícone Bike para motos", () => {
		render(<FipeResultHero price={mockPrice} vehicleType="motos" />);
		expect(screen.getByTestId("vehicle-icon")).toHaveClass("lucide-bike");
	});

	it("usa ícone Truck para caminhões", () => {
		render(<FipeResultHero price={mockPrice} vehicleType="caminhoes" />);
		expect(screen.getByTestId("vehicle-icon")).toHaveClass("lucide-truck");
	});
});

describe("FipeResultHero - placeholder mode", () => {
	it("renderiza placeholder com '—' nos valores", () => {
		render(<FipeResultHero vehicleType="carros" />);
		expect(screen.getAllByText("—").length).toBeGreaterThan(0);
	});

	it("renderiza botão copiar desabilitado no placeholder", () => {
		render(<FipeResultHero vehicleType="carros" />);
		expect(screen.getByRole("button", { name: /copiar/i })).toBeDisabled();
	});

	it("não renderiza preço real no placeholder", () => {
		render(<FipeResultHero vehicleType="carros" />);
		expect(screen.queryByText("118.345,00")).not.toBeInTheDocument();
	});
});

describe("FipeResultHero - loading mode", () => {
	it("renderiza placeholder com spinner", () => {
		render(<FipeResultHero vehicleType="carros" loading />);
		expect(screen.getByTestId("loader-icon")).toBeInTheDocument();
	});
});
