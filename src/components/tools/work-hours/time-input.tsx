"use client";

import { Clock } from "lucide-react";
import {
	forwardRef,
	useCallback,
	useId,
	useImperativeHandle,
	useRef,
} from "react";

export type TimeInputHandle = {
	focus: () => void;
};

type TimeInputProps = {
	label: string;
	value: string;
	onChange: (value: string) => void;
	accent?: boolean;
	onComplete?: () => void;
};

export const TimeInput = forwardRef<TimeInputHandle, TimeInputProps>(
	function TimeInput({ label, value, onChange, accent, onComplete }, ref) {
		const uid = useId();
		const hhRef = useRef<HTMLInputElement>(null);
		const mmRef = useRef<HTMLInputElement>(null);

		const [hh, mm] = value ? value.split(":") : ["", ""];

		useImperativeHandle(ref, () => ({
			focus: () => {
				hhRef.current?.focus();
				hhRef.current?.select();
			},
		}));

		const handleHhChange = useCallback(
			(e: React.ChangeEvent<HTMLInputElement>) => {
				let val = e.target.value.replace(/\D/g, "").slice(0, 2);
				if (val.length === 2) {
					const num = Number.parseInt(val, 10);
					if (num > 23) val = "23";
					onChange(`${val}:${mm}`);
					mmRef.current?.focus();
					mmRef.current?.select();
				} else {
					onChange(val.length === 0 ? "" : `${val}:${mm}`);
				}
			},
			[mm, onChange],
		);

		const handleMmChange = useCallback(
			(e: React.ChangeEvent<HTMLInputElement>) => {
				let val = e.target.value.replace(/\D/g, "").slice(0, 2);
				if (val.length === 1 && Number.parseInt(val, 10) > 5) val = "5";
				if (val.length === 2) {
					const num = Number.parseInt(val, 10);
					if (num > 59) val = "59";
					onChange(`${hh}:${val}`);
					// After completing MM, move to next TimeInput
					onComplete?.();
				} else {
					onChange(val.length === 0 ? "" : `${hh}:${val}`);
				}
			},
			[hh, onChange, onComplete],
		);

		const handleHhKeyDown = useCallback(
			(e: React.KeyboardEvent<HTMLInputElement>) => {
				if (e.key === "ArrowRight" || e.key === "." || e.key === ":") {
					e.preventDefault();
					mmRef.current?.focus();
					mmRef.current?.select();
				}
			},
			[],
		);

		const handleMmKeyDown = useCallback(
			(e: React.KeyboardEvent<HTMLInputElement>) => {
				if (e.key === "ArrowLeft" || e.key === "Backspace") {
					if (!mm && e.key === "Backspace") {
						e.preventDefault();
						hhRef.current?.focus();
						hhRef.current?.select();
					}
				}
			},
			[mm],
		);

		return (
			<div className="flex flex-col gap-1">
				<label
					htmlFor={`${uid}-hh`}
					className="text-[10.5px] font-semibold uppercase tracking-[0.04em] text-muted-foreground"
				>
					{label}
				</label>
				<div
					data-accent={accent ? true : undefined}
					className="flex  items-center gap-1.5 rounded-lg border border-input bg-card px-2.5 py-2 text-foreground transition-colors has-focus-visible:border-ring has-focus-visible:ring-2 has-focus-visible:ring-ring/30"
				>
					<Clock className="size-3.5 shrink-0 text-muted-foreground/60" />
					<div className="flex flex-1 items-center gap-0.5">
						<input
							ref={hhRef}
							id={`${uid}-hh`}
							type="text"
							inputMode="numeric"
							maxLength={2}
							value={hh}
							onChange={handleHhChange}
							onKeyDown={handleHhKeyDown}
							className="w-10 shrink-0 bg-transparent text-center font-mono text-base font-semibold text-foreground outline-none [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
							placeholder="00"
							autoComplete="off"
						/>
						<span className="text-sm font-semibold text-muted-foreground/50">
							:
						</span>
						<input
							ref={mmRef}
							id={`${uid}-mm`}
							type="text"
							inputMode="numeric"
							maxLength={2}
							value={mm}
							onChange={handleMmChange}
							onKeyDown={handleMmKeyDown}
							className="w-10 shrink-0 bg-transparent text-center font-mono text-base font-semibold text-foreground outline-none [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
							placeholder="00"
							autoComplete="off"
						/>
					</div>
				</div>
			</div>
		);
	},
);
