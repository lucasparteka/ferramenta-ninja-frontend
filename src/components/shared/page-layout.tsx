import { AdSlot } from "@/components/ads/ad-slot";
import { JsonLd } from "@/components/seo/json-ld";
import { ADSENSE_SLOTS } from "@/lib/ads/config";
import { findCategoryByToolHref, findToolByHref } from "@/lib/data/tools";
import {
	type BreadcrumbItem,
	breadcrumbSchema,
	type FaqItem,
	faqSchema,
	webApplicationSchema,
} from "@/lib/seo/jsonld";
import { Breadcrumb } from "./breadcrumb";
import { CategoryToolsSection } from "./category-tools-section";

type ToolMaxWidth = "1280" | "1400" | "1536" | "1800" | "1920";

const MAX_WIDTH_CLASSES: Record<ToolMaxWidth, string> = {
	"1280": "max-w-7xl",
	"1400": "max-w-[1400px]",
	"1536": "max-w-screen-2xl",
	"1800": "max-w-[1800px]",
	"1920": "max-w-[1920px]",
};

type PageLayoutProps = {
	title: string;
	description: string;
	children: React.ReactNode;
	toolHref?: string;
	maxWidth?: ToolMaxWidth;
	compact?: boolean;
	faq?: FaqItem[];
	relatedTools?: React.ReactNode;
	extraContent?: React.ReactNode;
	/** Desativa os blocos de anúncio desta página. */
	hideAds?: boolean;
};

export function PageLayout({
	title,
	description,
	children,
	toolHref,
	maxWidth,
	faq,
	relatedTools,
	extraContent,
	hideAds = false,
}: PageLayoutProps) {
	const tool = toolHref ? findToolByHref(toolHref) : undefined;
	const category = toolHref ? findCategoryByToolHref(toolHref) : undefined;

	const breadcrumbs: BreadcrumbItem[] = tool
		? [
				{ label: "Início", href: "/" },
				...(category
					? [{ label: category.name, href: `/categorias/${category.id}` }]
					: []),
				{ label: tool.name, href: tool.href },
			]
		: [];

	return (
		<>
			<div className="w-full px-4 sm:px-6 lg:px-8 my-3 xl:my-8">
				{tool && breadcrumbs.length > 0 && <Breadcrumb items={breadcrumbs} />}
			</div>
			<div className="mx-auto max-w-7xl flex flex-col my-3 xl:my-8 justify-center p-4">
				<div className="flex flex-col xl:justify-center">
					<h1 className="text-2xl xl:text-4xl xl:text-center font-semibold tracking-tight text-foreground">
						{title}
					</h1>
					<p className="text-sm xl:text-base xl:text-center text-muted-foreground lg:mt-2">
						{description}
					</p>
				</div>
			</div>

			<div
				className={[
					maxWidth ? `mx-auto ${MAX_WIDTH_CLASSES[maxWidth]}` : "mx-auto",
					"px-4 sm:px-6 lg:px-8 xl:min-h-[60dvh]",
				].join(" ")}
			>
				{children}
			</div>

			<div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
				{!hideAds && (
					<AdSlot slot={ADSENSE_SLOTS.toolBottom} className="mt-10 max-w-4xl" />
				)}

				{toolHref && <CategoryToolsSection currentHref={toolHref} />}

				{relatedTools && <div className="mt-12">{relatedTools}</div>}

				{extraContent && (
					<div className="mt-12 space-y-8 text-muted-foreground">
						{extraContent}
					</div>
				)}

				{!hideAds && (extraContent || (faq && faq.length > 0)) && (
					<AdSlot
						slot={ADSENSE_SLOTS.content}
						variant="in-article"
						className="mt-12 max-w-3xl"
					/>
				)}

				{faq && faq.length > 0 && <FaqSection items={faq} />}

				{tool && (
					<>
						<JsonLd
							data={webApplicationSchema({
								name: tool.name,
								description: tool.description,
								href: tool.href,
								category: category?.name,
							})}
						/>
						<JsonLd data={breadcrumbSchema(breadcrumbs)} />
					</>
				)}
				{faq && faq.length > 0 && <JsonLd data={faqSchema(faq)} />}
			</div>
		</>
	);
}

function FaqSection({ items }: { items: FaqItem[] }) {
	return (
		<section className="mt-12 space-y-6">
			<h2 className="text-base font-semibold text-foreground">
				Perguntas frequentes
			</h2>
			<div className="space-y-6">
				{items.map((item) => (
					<div key={item.question}>
						<h3 className="mb-1 font-semibold text-foreground">
							{item.question}
						</h3>
						<p className="text-muted-foreground">{item.answer}</p>
					</div>
				))}
			</div>
		</section>
	);
}
