import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type LayoutFProps = {
	left: ReactNode;
	center: ReactNode;
	right: ReactNode;
	className?: string;
};

export function LayoutF({ left, center, right, className }: LayoutFProps) {
	return (
		<div
			className={cn(
				"grid grid-cols-1 lg:grid-cols-[1fr_1.1fr_1.1fr] gap-3",
				className,
			)}
		>
			<aside className="flex flex-col rounded-lg border border-border bg-card overflow-hidden">
				{left}
			</aside>
			<main className="flex flex-col rounded-lg border border-border bg-card overflow-hidden min-w-0">
				{center}
			</main>
			<aside className="flex flex-col rounded-lg border border-border bg-card overflow-hidden">
				{right}
			</aside>
		</div>
	);
}
