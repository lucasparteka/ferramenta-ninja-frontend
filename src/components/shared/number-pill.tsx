"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type NumberPillProps = {
	value: number;
	onChange: (value: number) => void;
	min?: number;
	max?: number;
	label?: string;
	ariaLabelInc?: string;
	ariaLabelDec?: string;
	className?: string;
};

export function NumberPill({
	value,
	onChange,
	min = 1,
	max = 99,
	label,
	ariaLabelInc = "Aumentar",
	ariaLabelDec = "Diminuir",
	className,
}: NumberPillProps) {
	return (
		<div className={cn("flex items-center gap-2", className)}>
			{label && <span className="text-xs text-muted-foreground">{label}</span>}
			<div className="flex items-center gap-1.5">
				<button
					type="button"
					onClick={() => onChange(Math.max(min, value - 1))}
					disabled={value <= min}
					className="flex h-5 w-5 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
					aria-label={ariaLabelDec}
				>
					<Minus className="h-2.5 w-2.5" />
				</button>
				<span className="w-6 text-center font-mono text-sm font-semibold tabular-nums">
					{value}
				</span>
				<button
					type="button"
					onClick={() => onChange(Math.min(max, value + 1))}
					disabled={value >= max}
					className="flex h-5 w-5 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
					aria-label={ariaLabelInc}
				>
					<Plus className="h-2.5 w-2.5" />
				</button>
			</div>
		</div>
	);
}
