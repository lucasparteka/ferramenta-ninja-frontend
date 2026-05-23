// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BarcodeGenerator } from "./barcode-generator";

vi.mock("jsbarcode", () => ({
	default: vi.fn((el: SVGSVGElement, value: string, options?: object) => {
		if (!el) return;
		const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
		rect.setAttribute("width", "100");
		rect.setAttribute("height", "80");
		el.appendChild(rect);
	}),
}));

afterEach(() => {
	cleanup();
});

function getInputByLabel(label: string | RegExp) {
	const inputs = screen.getAllByLabelText(label);
	return inputs.find((el) => el.tagName === "INPUT") || inputs[0];
}

function getFirstButton(name: RegExp | string) {
	const buttons = screen.getAllByRole("button", { name });
	return buttons[0];
}

describe("BarcodeGenerator - renderização", () => {
	it("renderiza com código de barras já gerado por padrão", () => {
		render(<BarcodeGenerator />);
		expect(
			screen.queryByText("Configure e clique em Gerar"),
		).not.toBeInTheDocument();
		expect(getInputByLabel(/conteúdo/i)).toHaveValue("7891234567895");
	});

	it("mostra toolbar com botões de ação", () => {
		render(<BarcodeGenerator />);
		expect(
			screen.getAllByRole("button", { name: /gerar/i }).length,
		).toBeGreaterThanOrEqual(1);
		expect(
			screen.getAllByRole("button", { name: /SVG/i }).length,
		).toBeGreaterThanOrEqual(1);
		expect(
			screen.getAllByRole("button", { name: /PNG/i }).length,
		).toBeGreaterThanOrEqual(1);
	});

	it("mostra grid de formatos com 6 cards", () => {
		render(<BarcodeGenerator />);
		const cards = screen.getAllByRole("button").filter((btn) => {
			const text = btn.textContent;
			return text && /(EAN-13|UPC-A|EAN-8|CODE 128|CODE 39|ITF-14)/.test(text);
		});
		expect(cards.length).toBe(6);
	});

	it("mostra campo de conteúdo e opções de toggles", () => {
		render(<BarcodeGenerator />);
		expect(getInputByLabel(/conteúdo/i)).toBeInTheDocument();
		expect(screen.getByText("Mostrar texto")).toBeInTheDocument();
		expect(screen.getByText("Quiet zone")).toBeInTheDocument();
		expect(screen.getByText("Fundo transparente")).toBeInTheDocument();
		expect(screen.getByText("Alta resolução")).toBeInTheDocument();
	});
});

describe("BarcodeGenerator - geração", () => {
	it("limpar valor e gerar mostra erro", () => {
		render(<BarcodeGenerator />);
		fireEvent.click(getFirstButton(/limpar/i));
		fireEvent.click(getFirstButton(/gerar/i));
		expect(
			screen.getByText("Digite o valor a ser codificado."),
		).toBeInTheDocument();
	});

	it("valor inválido para EAN-13 mostra erro ao gerar", () => {
		render(<BarcodeGenerator />);
		const input = getInputByLabel(/conteúdo/i);
		fireEvent.change(input, { target: { value: "123" } });
		fireEvent.click(getFirstButton(/gerar/i));
		const errors = screen.getAllByText(
			/EAN-13 requer 12 ou 13 dígitos \(3 digitados\)/i,
		);
		expect(errors.length).toBeGreaterThanOrEqual(1);
	});

	it("trocar formato preenche com sample válido e gera automaticamente", () => {
		render(<BarcodeGenerator />);
		const formatSelect = screen.getByLabelText(/formato/i);
		fireEvent.change(formatSelect, { target: { value: "CODE128" } });
		const input = getInputByLabel(/conteúdo/i) as HTMLInputElement;
		expect(input.value).toBe("INV-2025-0042");
		expect(
			screen.queryByText("Configure e clique em Gerar"),
		).not.toBeInTheDocument();
	});
});

describe("BarcodeGenerator - validação", () => {
	it("dígitos suficientes para EAN-13 mostra chip válido", () => {
		render(<BarcodeGenerator />);
		// Valor default já tem 13 dígitos
		const chip = screen.getByText(/13 de 13 dígitos · válido/i);
		expect(chip).toBeInTheDocument();
	});

	it("insuficientes mostra inválido", () => {
		render(<BarcodeGenerator />);
		const input = getInputByLabel(/conteúdo/i);
		fireEvent.change(input, { target: { value: "123" } });
		expect(screen.getByText(/requer 12 ou 13 dígitos/i)).toBeInTheDocument();
	});

	it("CODE128 aceita caracteres alfanuméricos sem erro de validação", () => {
		render(<BarcodeGenerator />);
		const formatSelect = screen.getByLabelText(/formato/i);
		fireEvent.change(formatSelect, { target: { value: "CODE128" } });
		const input = getInputByLabel(/conteúdo/i);
		fireEvent.change(input, { target: { value: "INV-2025-0042" } });
		expect(screen.getByText(/Alfanumérico · válido/i)).toBeInTheDocument();
	});
});

describe("BarcodeGenerator - interações", () => {
	it("clicar em card de formato alterna formato ativo e preenche sample", () => {
		render(<BarcodeGenerator />);
		const cards = screen.getAllByRole("button");
		const code128Card = cards.find((btn) =>
			btn.textContent?.includes("CODE 128"),
		);
		expect(code128Card).toBeDefined();
		fireEvent.click(code128Card!);
		const input = getInputByLabel(/conteúdo/i) as HTMLInputElement;
		expect(input.value).toBe("INV-2025-0042");
	});

	it("SwitchRow Mostrar texto alterna displayValue", () => {
		render(<BarcodeGenerator />);
		const switches = screen.getAllByRole("switch");
		const displaySwitch = switches.find((el) =>
			el.textContent?.includes("Mostrar texto"),
		);
		expect(displaySwitch).toBeDefined();
		fireEvent.click(displaySwitch!);
	});

	it("botão Limpar reseta estado", () => {
		render(<BarcodeGenerator />);
		fireEvent.click(getFirstButton(/limpar/i));
		const clearedInput = getInputByLabel(/conteúdo/i) as HTMLInputElement;
		expect(clearedInput.value).toBe("");
	});
});

describe("BarcodeGenerator - download", () => {
	it("botões de download aparecem por padrão (barcode gerado)", () => {
		render(<BarcodeGenerator />);
		expect(
			screen.getAllByRole("button", { name: /SVG/i }).length,
		).toBeGreaterThanOrEqual(1);
		expect(
			screen.getAllByRole("button", { name: /PNG/i }).length,
		).toBeGreaterThanOrEqual(1);
	});
});

describe("BarcodeGenerator - mobile", () => {
	it("toolbar mobile mostra Sheet trigger", () => {
		render(<BarcodeGenerator />);
		const optionsButton = screen.getByRole("button", { name: /opções/i });
		expect(optionsButton).toBeInTheDocument();
	});
});
