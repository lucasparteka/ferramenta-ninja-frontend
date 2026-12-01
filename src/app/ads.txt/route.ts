import { ADSENSE_ENABLED, ADSENSE_PUBLISHER_ID } from "@/lib/ads/config";

export const dynamic = "force-static";

export function GET() {
	if (!ADSENSE_ENABLED) {
		return new Response("Not found", { status: 404 });
	}

	return new Response(
		`google.com, ${ADSENSE_PUBLISHER_ID}, DIRECT, f08c47fec0942fa0\n`,
		{
			headers: {
				"Content-Type": "text/plain; charset=utf-8",
				"Cache-Control": "public, max-age=86400",
			},
		},
	);
}
