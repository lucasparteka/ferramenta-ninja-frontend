// @vitest-environment jsdom
import {
	cleanup,
	fireEvent,
	render,
	screen,
	waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TabelaFipeClient } from "./tabela-fipe-client";

const mockFetchBrands = vi.fn();
const mockFetchModels = vi.fn();
const mockFetchYears = vi.fn();
const mockFetchPrice = vi.fn();

vi.mock("@/lib/fipe/client", async () => {
	const actual =
		await vi.importActual<typeof import("@/lib/fipe/client")>(
			"@/lib/fipe/client",
		);
	return {
		...actual,
		fetchBrands: (...args: unknown[]) => mockFetchBrands(...args),
		fetchModels: (...args: unknown[]) => mockFetchModels(...args),
		fetchYears: (...args: unknown[]) => mockFetchYears(...args),
		fetchPrice: (...args: unknown[]) => mockFetchPrice(...args),
	};
});

beforeEach(() => {
	mockFetchBrands.mockResolvedValue([]);
	mockFetchModels.mockResolvedValue([]);
	mockFetchYears.mockResolvedValue([]);
	mockFetchPrice.mockResolvedValue({
		valor: "R$ 0,00",
		marca: "",
		modelo: "",
		anoModelo: 0,
		combustivel: "",
		codigoFipe: "",
		mesReferencia: "",
		tipoVeiculo: 1,
		siglaCombustivel: "",
	});
});

afterEach(() => {
	cleanup();
	vi.clearAllMocks();
});

describe("TabelaFipeClient - renderização", () => {
	it("renderiza OptionSwitch com 3 tipos", () => {
		render(<TabelaFipeClient />);
		expect(screen.getByRole("button", { name: /carros/i })).toBeInTheDocument();
		expect(screen.getByRole("button", { name: /motos/i })).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /caminhões/i }),
		).toBeInTheDocument();
	});

	it("renderiza 3 FipeStep (Marca, Modelo, Ano)", () => {
		render(<TabelaFipeClient />);
		expect(screen.getByText("Marca")).toBeInTheDocument();
		expect(screen.getByText("Modelo")).toBeInTheDocument();
		expect(screen.getByText("Ano")).toBeInTheDocument();
	});

	it("botão 'Consultar preço' desabilitado sem seleção completa", () => {
		render(<TabelaFipeClient />);
		const btn = screen.getByRole("button", { name: /consultar preço/i });
		expect(btn).toBeDisabled();
	});

	it("estado vazio mostra placeholder com '—'", () => {
		render(<TabelaFipeClient />);
		expect(screen.getAllByText("—").length).toBeGreaterThan(0);
	});
});

describe("TabelaFipeClient - cascata e resultado", () => {
	it("seleciona tipo e carrega marcas", async () => {
		mockFetchBrands.mockResolvedValue([{ codigo: "1", nome: "Volkswagen" }]);

		render(<TabelaFipeClient />);
		const carrosBtn = screen.getByRole("button", { name: /carros/i });
		fireEvent.click(carrosBtn);

		await waitFor(() => {
			expect(mockFetchBrands).toHaveBeenCalledWith("carros");
		});

		await waitFor(() => {
			expect(
				screen.getByRole("option", { name: "Volkswagen" }),
			).toBeInTheDocument();
		});
	});

	it("seleciona marca e carrega modelos", async () => {
		mockFetchBrands.mockResolvedValue([{ codigo: "1", nome: "Volkswagen" }]);
		mockFetchModels.mockResolvedValue([{ codigo: 1, nome: "Golf 1.4 TSI" }]);

		render(<TabelaFipeClient />);

		// Seleciona tipo
		fireEvent.click(screen.getByRole("button", { name: /carros/i }));
		await waitFor(() => expect(mockFetchBrands).toHaveBeenCalled());

		// Seleciona marca
		const brandSelect = screen.getAllByRole("combobox")[0];
		fireEvent.change(brandSelect, { target: { value: "1" } });

		await waitFor(() => {
			expect(mockFetchModels).toHaveBeenCalledWith("carros", "1");
		});

		await waitFor(() => {
			expect(
				screen.getByRole("option", { name: "Golf 1.4 TSI" }),
			).toBeInTheDocument();
		});
	});

	it("seleciona modelo e carrega anos", async () => {
		mockFetchBrands.mockResolvedValue([{ codigo: "1", nome: "VW" }]);
		mockFetchModels.mockResolvedValue([{ codigo: 1, nome: "Golf" }]);
		mockFetchYears.mockResolvedValue([
			{ codigo: "2020-1", nome: "2020 Gasolina" },
		]);

		render(<TabelaFipeClient />);

		fireEvent.click(screen.getByRole("button", { name: /carros/i }));
		await waitFor(() => expect(mockFetchBrands).toHaveBeenCalled());

		fireEvent.change(screen.getAllByRole("combobox")[0], {
			target: { value: "1" },
		});
		await waitFor(() => expect(mockFetchModels).toHaveBeenCalled());

		fireEvent.change(screen.getAllByRole("combobox")[1], {
			target: { value: "1" },
		});

		await waitFor(() => {
			expect(mockFetchYears).toHaveBeenCalledWith("carros", "1", "1");
		});

		await waitFor(() => {
			expect(
				screen.getByRole("option", { name: "2020 Gasolina" }),
			).toBeInTheDocument();
		});
	});

	it("consulta preço e exibe resultado", async () => {
		mockFetchBrands.mockResolvedValue([{ codigo: "1", nome: "VW" }]);
		mockFetchModels.mockResolvedValue([{ codigo: 1, nome: "Golf" }]);
		mockFetchYears.mockResolvedValue([
			{ codigo: "2020-1", nome: "2020 Gasolina" },
		]);
		mockFetchPrice.mockResolvedValue({
			valor: "R$ 118.345,00",
			marca: "Volkswagen",
			modelo: "Golf 1.4 TSI",
			anoModelo: 2020,
			combustivel: "Gasolina",
			codigoFipe: "005340-3",
			mesReferencia: "maio/2026",
			tipoVeiculo: 1,
			siglaCombustivel: "G",
		});

		render(<TabelaFipeClient />);

		// Cascata completa
		fireEvent.click(screen.getByRole("button", { name: /carros/i }));
		await waitFor(() => expect(mockFetchBrands).toHaveBeenCalled());

		fireEvent.change(screen.getAllByRole("combobox")[0], {
			target: { value: "1" },
		});
		await waitFor(() => expect(mockFetchModels).toHaveBeenCalled());

		fireEvent.change(screen.getAllByRole("combobox")[1], {
			target: { value: "1" },
		});
		await waitFor(() => expect(mockFetchYears).toHaveBeenCalled());

		fireEvent.change(screen.getAllByRole("combobox")[2], {
			target: { value: "2020-1" },
		});

		// Consulta
		const btn = screen.getByRole("button", { name: /consultar preço/i });
		expect(btn).not.toBeDisabled();
		fireEvent.click(btn);

		await waitFor(() => {
			expect(mockFetchPrice).toHaveBeenCalledWith("carros", "1", "1", "2020-1");
		});

		await waitFor(() => {
			expect(screen.getByText("118.345,00")).toBeInTheDocument();
		});
	});
});

describe("TabelaFipeClient - erro", () => {
	it("mostra mensagem de erro quando fetch falha", async () => {
		mockFetchBrands.mockRejectedValue(new Error("Falha"));

		render(<TabelaFipeClient />);
		fireEvent.click(screen.getByRole("button", { name: /carros/i }));

		await waitFor(() => {
			expect(screen.getByText(/falha ao buscar marcas/i)).toBeInTheDocument();
		});
	});
});
