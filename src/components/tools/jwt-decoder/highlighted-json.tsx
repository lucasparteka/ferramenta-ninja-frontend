import { useMemo } from "react";

type Props = {
	text: string;
};

export function HighlightedJson({ text }: Props) {
	const lines = useMemo(() => text.split("\n"), [text]);

	return (
		<pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap break-all select-all">
			{lines.map((line, i) => {
				const match = line.match(/^(\s*)("[\w$]+"):\s*(.*)$/);
				if (!match) {
					return <div key={i}>{line || " "}</div>;
				}
				const [, indent, key, rest] = match;
				const trimmed = rest.trim();
				const isStr = /^".*",?$/.test(trimmed);
				const isNum = /^-?\d+(\.\d+)?,?$/.test(trimmed);
				const isBool = /^(true|false),?$/.test(trimmed);
				const isNull = /^null,?$/.test(trimmed);

				return (
					<div key={i}>
						<span>{indent}</span>
						<span className="text-violet-600 dark:text-violet-400">{key}</span>
						<span className="text-muted-foreground">: </span>
						<span
							className={
								isStr
									? "text-emerald-600 dark:text-emerald-400"
									: isNum
										? "text-amber-600 dark:text-amber-400"
										: isBool || isNull
											? "text-sky-600 dark:text-sky-400"
											: ""
							}
						>
							{rest}
						</span>
					</div>
				);
			})}
		</pre>
	);
}
