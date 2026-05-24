export type VerifyResult =
	| { valid: true; algorithm: string }
	| { valid: false; algorithm: string; error: string };

function base64UrlToArrayBuffer(str: string): ArrayBuffer {
	const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
	const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
	const binary = atob(padded);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) {
		bytes[i] = binary.charCodeAt(i);
	}
	return bytes.buffer;
}

function getAlgorithmParams(
	alg: string,
): { name: string; hash: string } | null {
	switch (alg) {
		case "HS256":
			return { name: "HMAC", hash: "SHA-256" };
		case "HS384":
			return { name: "HMAC", hash: "SHA-384" };
		case "HS512":
			return { name: "HMAC", hash: "SHA-512" };
		default:
			return null;
	}
}

export async function verifyJWTSignature(
	token: string,
	secret: string,
): Promise<VerifyResult> {
	if (!token || !secret) {
		return {
			valid: false,
			algorithm: "unknown",
			error: "Token e segredo são obrigatórios.",
		};
	}

	const parts = token.trim().split(".");
	if (parts.length !== 3) {
		return {
			valid: false,
			algorithm: "unknown",
			error: "JWT inválido: esperado 3 partes.",
		};
	}

	try {
		const header = JSON.parse(
			atob(parts[0].replace(/-/g, "+").replace(/_/g, "/")),
		) as Record<string, unknown>;
		const algorithm = typeof header.alg === "string" ? header.alg : "unknown";
		const params = getAlgorithmParams(algorithm);

		if (!params) {
			return {
				valid: false,
				algorithm,
				error: `Algoritmo "${algorithm}" não suportado para verificação. Apenas HMAC (HS256/HS384/HS512) é suportado.`,
			};
		}

		const key = await crypto.subtle.importKey(
			"raw",
			new TextEncoder().encode(secret),
			{ name: params.name, hash: params.hash } as HmacImportParams,
			false,
			["verify"],
		);

		const signature = base64UrlToArrayBuffer(parts[2]);
		const data = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
		const valid = await crypto.subtle.verify(
			{ name: params.name } as HmacKeyGenParams,
			key,
			signature,
			data,
		);

		return valid
			? { valid: true as const, algorithm }
			: {
					valid: false as const,
					algorithm,
					error: "Assinatura inválida para o segredo fornecido.",
				};
	} catch {
		return {
			valid: false,
			algorithm: "unknown",
			error: "Erro ao verificar assinatura. Verifique o segredo.",
		};
	}
}
