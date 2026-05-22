// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { BusinessDaysCalculator } from "./business-days-calculator";

afterEach(() => {
	cleanup();
});

function getEnabledButton(name: RegExp | string) {
	const buttons = screen.getAllByRole("button", { name });
	return buttons.find((b) => !b.hasAttribute("disabled")) || buttons[0];
}

function getInputByLabelText(label: string | RegExp) {
	const all = screen.getAllByLabelText(label);
	return all.find((el) => el.tagName === "INPUT") || all[0];
}

describe("BusinessDaysCalculator - renderização", () => {
	it("renderiza com inputs de data e botão calcular", () => {
		render(<BusinessDaysCalculator />);
		expect(getInputByLabelText(/de/i)).toBeInTheDocument();
		expect(getInputByLabelText(/até/i)).toBeInTheDocument();
		expect(screen.getByRole("button", { name: /limpar/i })).toBeInTheDocument();
	});

	it("modo add esconde data final e mostra input de dias", () => {
		render(<BusinessDaysCalculator />);
		const addButton = getEnabledButton(/somar dias/i);
		fireEvent.click(addButton);
		expect(screen.queryByLabelText(/até/i)).not.toBeInTheDocument();
		expect(
			screen.getByLabelText(/dias úteis a adicionar/i),
		).toBeInTheDocument();
	});

	it("botão calcular desabilitado sem dados", () => {
		render(<BusinessDaysCalculator />);
		const buttons = screen.getAllByRole("button", { name: /calcular/i });
		const enabled = buttons.find((b) => !b.hasAttribute("disabled"));
		expect(enabled).toBeUndefined();
	});
});

describe("BusinessDaysCalculator - cálculo range", () => {
	it("calcula dias úteis entre duas datas e exibe resultado", () => {
		render(<BusinessDaysCalculator />);

		const startInput = getInputByLabelText(/de/i);
		const endInput = getInputByLabelText(/até/i);

		fireEvent.change(startInput, { target: { value: "02/06/2026" } });
		fireEvent.change(endInput, { target: { value: "06/06/2026" } });

		const calcButton = getEnabledButton(/calcular/i);
		expect(calcButton).toBeDefined();
		fireEvent.click(calcButton);

		// Busca o número grande de resultado (classe específica do hero)
		const heroNumber = screen.getByText((content, element) => {
			return (
				content === "3" &&
				element?.tagName === "DIV" &&
				element?.className.includes("text-7xl")
			);
		});
		expect(heroNumber).toBeInTheDocument();
	});

	it("mostra erro quando data final é anterior à inicial", () => {
		render(<BusinessDaysCalculator />);

		const startInput = getInputByLabelText(/de/i);
		const endInput = getInputByLabelText(/até/i);

		fireEvent.change(startInput, { target: { value: "10/06/2026" } });
		fireEvent.change(endInput, { target: { value: "02/06/2026" } });

		const calcButton = getEnabledButton(/calcular/i);
		fireEvent.click(calcButton);

		expect(
			screen.getByText(/data final deve ser igual ou posterior/i),
		).toBeInTheDocument();
	});
});

describe("BusinessDaysCalculator - cálculo add", () => {
	it("adiciona dias úteis e mostra data resultante", () => {
		render(<BusinessDaysCalculator />);

		const addButton = getEnabledButton(/somar dias/i);
		fireEvent.click(addButton);

		const startInput = getInputByLabelText(/de/i);
		const daysInput = screen.getByLabelText(/dias úteis a adicionar/i);

		fireEvent.change(startInput, { target: { value: "02/06/2026" } });
		fireEvent.change(daysInput, { target: { value: "5" } });

		const calcButton = getEnabledButton(/calcular/i);
		fireEvent.click(calcButton);

		// 02/06 + 5 úteis pulando Corpus Christi = 10/06/2026
		// formatFullDate retorna "10 de junho de 2026"
		expect(screen.getByText(/10 de junho de 2026/i)).toBeInTheDocument();
	});
});

describe("BusinessDaysCalculator - limpar", () => {
	it("botão limpar limpa resultados", () => {
		render(<BusinessDaysCalculator />);

		const startInput = getInputByLabelText(/de/i);
		const endInput = getInputByLabelText(/até/i);

		fireEvent.change(startInput, { target: { value: "02/06/2026" } });
		fireEvent.change(endInput, { target: { value: "06/06/2026" } });

		const calcButton = getEnabledButton(/calcular/i);
		fireEvent.click(calcButton);

		const heroNumber = screen.getByText((content, element) => {
			return (
				content === "3" &&
				element?.tagName === "DIV" &&
				element?.className.includes("text-7xl")
			);
		});
		expect(heroNumber).toBeInTheDocument();

		const clearButton = screen.getByRole("button", { name: /limpar/i });
		fireEvent.click(clearButton);

		// Resultado deve desaparecer
		expect(
			screen.queryByText((content, element) => {
				return (
					content === "3" &&
					element?.tagName === "DIV" &&
					element?.className.includes("text-7xl")
				);
			}),
		).not.toBeInTheDocument();
		expect(startInput).toHaveValue("");
	});
});
