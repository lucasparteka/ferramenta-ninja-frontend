"use client";

import { Settings } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { parseTime } from "@/lib/work-hours";
import { TimeInput } from "./time-input";

type WorkHoursSettingsProps = {
	dailyTargetMinutes: number;
	weeklyTargetMinutes: number;
	onUpdateSettings: (dailyMinutes: number, weeklyMinutes: number) => void;
};

function minutesToTimeString(minutes: number): string {
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function WorkHoursSettings({
	dailyTargetMinutes,
	weeklyTargetMinutes,
	onUpdateSettings,
}: WorkHoursSettingsProps) {
	const [open, setOpen] = useState(false);
	const [dailyTime, setDailyTime] = useState(
		minutesToTimeString(dailyTargetMinutes),
	);
	const [weeklyTime, setWeeklyTime] = useState(
		minutesToTimeString(weeklyTargetMinutes),
	);

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger
				render={
					<Button
						type="button"
						variant="ghost"
						size="sm"
						aria-label="Configurar jornada"
					/>
				}
			>
				<Settings className="mr-1 size-3" />
				Jornada
			</PopoverTrigger>
			<PopoverContent align="end" className="w-72 space-y-4">
				<div className="space-y-1">
					<h4 className="text-sm font-semibold text-foreground">
						Jornada de trabalho
					</h4>
					<p className="text-xs text-muted-foreground">
						Ajuste as metas diária e semanal.
					</p>
				</div>

				<div className="space-y-3">
					<TimeInput
						label="Jornada diária"
						value={dailyTime}
						maxHours={24}
						onChange={(v) => {
							setDailyTime(v);
							const minutes = parseTime(v);
							if (minutes > 0)
								onUpdateSettings(
									minutes,
									parseTime(weeklyTime) || weeklyTargetMinutes,
								);
						}}
					/>
					<TimeInput
						label="Jornada semanal"
						value={weeklyTime}
						maxHours={168}
						onChange={(v) => {
							setWeeklyTime(v);
							const minutes = parseTime(v);
							if (minutes > 0)
								onUpdateSettings(
									parseTime(dailyTime) || dailyTargetMinutes,
									minutes,
								);
						}}
					/>
				</div>
			</PopoverContent>
		</Popover>
	);
}
