import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FipeStep } from "./fipe-step";

afterEach(() => {
	cleanup();
});

describe("FipeStep", () => {
	const defaultProps = {
		stepNumber: 1,
		label: "Marca",
		value: "",
		options: [
			{ value: "1", label: "Volkswagen" },
			{ value: "2", label: "Toyota" },
		],
		onChange: vi.fn(),
	};

	it("renderiza número, label e select", () => {
		render(<FipeStep {...defaultProps} />);
		expect(screen.getByText("1")).toBeInTheDocument();
		expect(screen.getByText("Marca")).toBeInTheDocument();
		expect(screen.getByRole("combobox")).toBeInTheDocument();
	});

	it("mostra Check quando done=true", () => {
		render(<FipeStep {...defaultProps} done />);
		expect(screen.queryByText("1")).not.toBeInTheDocument();
		expect(screen.queryByTestId("check-icon")).toBeInTheDocument();
	});

	it("mostra active styling quando active=true", () => {
		render(<FipeStep {...defaultProps} active />);
		const badge = screen.getByTestId("step-badge");
		expect(badge).toHaveClass("bg-primary");
		expect(badge).toHaveClass("text-primary-foreground");
	});

	it("select é disabled quando disabled=true", () => {
		render(<FipeStep {...defaultProps} disabled />);
		expect(screen.getByRole("combobox")).toBeDisabled();
	});

	it("mostra loading spinner quando loading=true", () => {
		render(<FipeStep {...defaultProps} loading />);
		expect(screen.getByTestId("loader-icon")).toBeInTheDocument();
	});

	it("renderiza opções corretamente", () => {
		render(<FipeStep {...defaultProps} />);
		expect(
			screen.getByRole("option", { name: "Selecione marca…" }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("option", { name: "Volkswagen" }),
		).toBeInTheDocument();
		expect(screen.getByRole("option", { name: "Toyota" })).toBeInTheDocument();
	});

	it("mostra done styling com cor verde", () => {
		render(<FipeStep {...defaultProps} done />);
		const badge = screen.getByTestId("step-badge");
		expect(badge).toHaveClass("bg-green-600");
	});
});
