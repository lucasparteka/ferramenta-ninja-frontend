import type { Metadata } from "next";
import type { Tool } from "@/lib/data/tools";

type ToolMetadataInput = {
	tool: Tool;
	title: string;
	description: string;
	keywords?: string[];
};

export function toolMetadata({
	tool,
	title,
	description,
	keywords,
}: ToolMetadataInput): Metadata {
	return {
		title,
		description,
		keywords,
		alternates: {
			canonical: tool.href,
		},
		openGraph: {
			title,
			description,
			url: tool.href,
			type: "website",
			images: [
				{
					url: `/api/og?title=${encodeURIComponent(title)}`,
					width: 1200,
					height: 630,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			images: [`/api/og?title=${encodeURIComponent(title)}`],
		},
	};
}
