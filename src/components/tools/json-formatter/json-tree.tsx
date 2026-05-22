"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import { forwardRef, useImperativeHandle, useMemo, useState } from "react";

interface TreeNode {
	id: string;
	key: string | number;
	type: "object" | "array" | "string" | "number" | "boolean" | "null";
	value?: string | number | boolean | null;
	children?: TreeNode[];
	count?: number;
	depth: number;
}

interface TreeStats {
	maxDepth: number;
	totalKeys: number;
	arrayCount: number;
	nullCount: number;
}

export interface JsonTreeViewHandle {
	expandAll: () => void;
	collapseAll: () => void;
}

function getNodeType(value: unknown): TreeNode["type"] {
	if (value === null) return "null";
	if (Array.isArray(value)) return "array";
	if (typeof value === "object") return "object";
	if (typeof value === "boolean") return "boolean";
	if (typeof value === "number") return "number";
	return "string";
}

function buildTree(
	data: unknown,
	key: string | number,
	path: string,
	depth: number,
): TreeNode {
	const type = getNodeType(data);

	if (type === "object" && data !== null) {
		const children = Object.entries(data as Record<string, unknown>).map(
			([k, v]) => buildTree(v, k, `${path}.${k}`, depth + 1),
		);
		return { id: path, key, type: "object", children, count: children.length, depth };
	}

	if (type === "array") {
		const children = (data as unknown[]).map((v, i) =>
			buildTree(v, i, `${path}[${i}]`, depth + 1),
		);
		return { id: path, key, type: "array", children, count: children.length, depth };
	}

	return {
		id: path,
		key,
		type,
		value: data as string | number | boolean | null,
		depth,
	};
}

function computeStats(data: unknown): TreeStats {
	let maxDepth = 0;
	let totalKeys = 0;
	let arrayCount = 0;
	let nullCount = 0;

	function traverse(value: unknown, depth: number): void {
		if (depth > maxDepth) maxDepth = depth;
		if (value === null) {
			nullCount++;
		} else if (Array.isArray(value)) {
			arrayCount++;
			for (const item of value) traverse(item, depth + 1);
		} else if (typeof value === "object") {
			for (const val of Object.values(value as Record<string, unknown>)) {
				totalKeys++;
				traverse(val, depth + 1);
			}
		}
	}

	traverse(data, 0);
	return { maxDepth, totalKeys, arrayCount, nullCount };
}

export function countNodes(data: unknown): number {
	if (data === null || typeof data !== "object") return 1;
	if (Array.isArray(data)) {
		return 1 + (data as unknown[]).reduce<number>((sum, item) => sum + countNodes(item), 0);
	}
	return (
		1 +
		Object.values(data as Record<string, unknown>).reduce<number>(
			(sum, val) => sum + countNodes(val),
			0,
		)
	);
}

const TYPE_COLORS: Record<TreeNode["type"], string> = {
	string: "oklch(0.50 0.15 145)",
	number: "oklch(0.55 0.18 25)",
	boolean: "oklch(0.55 0.18 290)",
	null: "var(--color-muted-foreground, #84848d)",
	object: "oklch(0.45 0.16 270)",
	array: "oklch(0.55 0.16 50)",
};

const TYPE_LABELS: Record<TreeNode["type"], string> = {
	string: "str",
	number: "num",
	boolean: "bool",
	null: "null",
	object: "obj",
	array: "arr",
};

function TypeBadge({ type }: { type: TreeNode["type"] }) {
	const color = TYPE_COLORS[type];
	return (
		<span
			style={{
				fontFamily: "var(--font-mono, monospace)",
				fontSize: 10,
				color,
				padding: "1px 5px",
				borderRadius: 3,
				background: `color-mix(in oklab, ${color} 10%, transparent)`,
				flexShrink: 0,
			}}
		>
			{TYPE_LABELS[type]}
		</span>
	);
}

interface TreeRowProps {
	node: TreeNode;
	collapsed: Set<string>;
	onToggle: (id: string) => void;
}

function TreeRow({ node, collapsed, onToggle }: TreeRowProps) {
	const isCollapsible = node.type === "object" || node.type === "array";
	const isCollapsed = isCollapsible && collapsed.has(node.id);
	const keyLabel =
		node.depth === 0
			? "root"
			: typeof node.key === "number"
				? `[${node.key}]`
				: node.key;

	return (
		<>
			<div
				className="flex min-w-0 items-center gap-1 py-[2px] pr-3"
				style={{ paddingLeft: node.depth * 14 + 8 }}
			>
				{isCollapsible ? (
					<button
						type="button"
						className="flex h-6 w-6 flex-shrink-0 items-center justify-center text-muted-foreground hover:text-foreground"
						onClick={() => onToggle(node.id)}
						aria-label={isCollapsed ? "Expandir" : "Colapsar"}
					>
						{isCollapsed ? (
							<ChevronRight className="h-4 w-4" />
						) : (
							<ChevronDown className="h-4 w-4" />
						)}
					</button>
				) : (
					<span className="h-6 w-6 flex-shrink-0" />
				)}

				<span
					className="flex-shrink-0 font-mono text-[12px]"
					style={{ color: "oklch(0.45 0.16 270)" }}
				>
					{keyLabel}
				</span>

				<span className="flex-shrink-0 text-[12px] text-muted-foreground">:</span>

				{isCollapsed && node.count !== undefined && (
					<span className="font-mono text-[11px] text-muted-foreground">
						{node.type === "array" ? `[${node.count}]` : `{${node.count}}`}
					</span>
				)}

				{node.value !== undefined && (
					<span
						className="truncate font-mono text-[12px]"
						style={{
							color: TYPE_COLORS[node.type],
							fontStyle: node.type === "null" ? "italic" : "normal",
						}}
					>
						{node.type === "string"
							? `"${node.value as string}"`
							: String(node.value)}
					</span>
				)}

				<div className="flex-1" />
				<TypeBadge type={node.type} />
			</div>

			{isCollapsible &&
				!isCollapsed &&
				node.children?.map((child) => (
					<TreeRow
						key={child.id}
						node={child}
						collapsed={collapsed}
						onToggle={onToggle}
					/>
				))}
		</>
	);
}

function getAllCollapsibleIds(node: TreeNode): string[] {
	if (node.type !== "object" && node.type !== "array") return [];
	const childIds = node.children?.flatMap(getAllCollapsibleIds) ?? [];
	return [node.id, ...childIds];
}

export const JsonTreeView = forwardRef<JsonTreeViewHandle, { data: unknown }>(
	function JsonTreeView({ data }, ref) {
		const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

		const { root, stats } = useMemo(() => {
			const rootNode = buildTree(data, "root", "root", 0);
			const treeStats = computeStats(data);
			return { root: rootNode, stats: treeStats };
		}, [data]);

		useImperativeHandle(ref, () => ({
			expandAll: () => setCollapsed(new Set()),
			collapseAll: () => setCollapsed(new Set(getAllCollapsibleIds(root))),
		}), [root]);

		function handleToggle(id: string) {
			setCollapsed((prev) => {
				const next = new Set(prev);
				if (next.has(id)) {
					next.delete(id);
				} else {
					next.add(id);
				}
				return next;
			});
		}

		return (
			<div className="flex min-h-0 flex-1 flex-col">
				<div className="flex-1 overflow-y-auto py-1.5">
					<TreeRow node={root} collapsed={collapsed} onToggle={handleToggle} />
				</div>
				<div className="flex flex-wrap items-center gap-x-3 border-t border-border bg-muted/40 px-4 py-2 text-[11px] text-muted-foreground">
					<span>
						<strong className="font-semibold text-foreground">
							{stats.maxDepth}
						</strong>{" "}
						profundidade
					</span>
					<span>·</span>
					<span>
						<strong className="font-semibold text-foreground">
							{stats.totalKeys}
						</strong>{" "}
						chaves
					</span>
					<span>·</span>
					<span>
						<strong className="font-semibold text-foreground">
							{stats.arrayCount}
						</strong>{" "}
						arrays
					</span>
					<span>·</span>
					<span>
						<strong className="font-semibold text-foreground">
							{stats.nullCount}
						</strong>{" "}
						null
					</span>
				</div>
			</div>
		);
	},
);
