"use client";

import { Check, ChevronDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type FipeStepProps = {
	stepNumber: number;
	label: string;
	value: string;
	options: { value: string; label: string }[];
	onChange: (value: string) => void;
	disabled?: boolean;
	loading?: boolean;
	done?: boolean;
	active?: boolean;
};

export function FipeStep({
	stepNumber,
	label,
	value,
	options,
	onChange,
	disabled = false,
	loading = false,
	done = false,
	active = false,
}: FipeStepProps) {
	const badgeClasses = cn(
		"h-[22px] w-[22px] shrink-0 rounded-full flex items-center justify-center text-[11px] font-bold transition-colors",
		active && "bg-primary text-primary-foreground",
		done && "bg-green-600 text-white",
		!active && !done && "bg-muted text-muted-foreground",
	);

	const selectClasses = cn(
		"w-full appearance-none rounded-lg border bg-card px-3 py-2 pr-8 text-[13px] transition-all",
		active
			? "border-primary ring-2 ring-primary/20"
			: "border-border hover:border-border-strong",
		disabled && "opacity-60 cursor-not-allowed",
	);

	return (
		<div className="flex items-start gap-3">
			{/* Step badge */}
			<div className={badgeClasses} data-testid="step-badge">
				{done ? (
					<Check size={10} strokeWidth={3} data-testid="check-icon" />
				) : (
					stepNumber
				)}
			</div>

			{/* Content */}
			<div className="min-w-0 flex-1">
				<div className="text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
					{label}
				</div>
				<div className="relative mt-1">
					<select
						className={selectClasses}
						value={value}
						onChange={(e) => onChange(e.target.value)}
						disabled={disabled || loading}
					>
						<option value="">
							{loading ? "Carregando..." : `Selecione ${label.toLowerCase()}…`}
						</option>
						{options.map((opt) => (
							<option key={opt.value} value={opt.value}>
								{opt.label}
							</option>
						))}
					</select>

					{/* Chevron icon overlay */}
					<div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5">
						{loading ? (
							<Loader2
								className="h-3.5 w-3.5 animate-spin text-muted-foreground"
								data-testid="loader-icon"
							/>
						) : (
							<ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
