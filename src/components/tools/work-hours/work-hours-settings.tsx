"use client";

import { Settings } from "lucide-react";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";

type WorkHoursSettingsProps = {
	dailyTargetMinutes: number;
	weeklyTargetMinutes: number;
	onUpdateSettings: (dailyMinutes: number, weeklyMinutes: number) => void;
};

export function WorkHoursSettings({
	dailyTargetMinutes,
	weeklyTargetMinutes,
	onUpdateSettings,
}: WorkHoursSettingsProps) {
	const [open, setOpen] = useState(false);
	const [dailyHours, setDailyHours] = useState(
		Math.floor(dailyTargetMinutes / 60),
	);
	const [weeklyHours, setWeeklyHours] = useState(
		Math.floor(weeklyTargetMinutes / 60),
	);

	const handleSave = useCallback(() => {
		onUpdateSettings(dailyHours * 60, weeklyHours * 60);
		setOpen(false);
	}, [dailyHours, weeklyHours, onUpdateSettings]);

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger>
				<Button
					variant="ghost"
					size="icon-sm"
					aria-label="Configurar jornada"
					className="text-muted-foreground hover:text-foreground"
				>
					<Settings className="size-4" />
				</Button>
			</PopoverTrigger>
			<PopoverContent align="end" className="w-64 space-y-4">
				<div className="space-y-1">
					<h4 className="text-sm font-semibold text-foreground">
						Jornada de trabalho
					</h4>
					<p className="text-xs text-muted-foreground">
						Ajuste as metas diária e semanal de horas.
					</p>
				</div>

				<div className="space-y-2">
					<div className="space-y-1">
						<Label htmlFor="daily-hours" className="text-xs">
							Jornada diária (horas)
						</Label>
						<Input
							id="daily-hours"
							type="number"
							min={1}
							max={24}
							value={dailyHours}
							onChange={(e) =>
								setDailyHours(
									Math.max(
										1,
										Math.min(24, Number.parseInt(e.target.value, 10) || 0),
									),
								)
							}
							className="h-8"
						/>
					</div>
					<div className="space-y-1">
						<Label htmlFor="weekly-hours" className="text-xs">
							Jornada semanal (horas)
						</Label>
						<Input
							id="weekly-hours"
							type="number"
							min={1}
							max={168}
							value={weeklyHours}
							onChange={(e) =>
								setWeeklyHours(
									Math.max(
										1,
										Math.min(168, Number.parseInt(e.target.value, 10) || 0),
									),
								)
							}
							className="h-8"
						/>
					</div>
				</div>

				<Button size="sm" className="w-full" onClick={handleSave}>
					Salvar
				</Button>
			</PopoverContent>
		</Popover>
	);
}
