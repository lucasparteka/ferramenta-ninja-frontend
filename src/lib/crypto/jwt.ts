export type JWTValid = {
	valid: true;
	header: Record<string, unknown>;
	payload: Record<string, unknown>;
	signature: string;
	algorithm: string;
	kid: string | null;
	claimCount: number;
	isExpired: boolean;
	expiresAt: Date | null;
	issuedAt: Date | null;
};

export type JWTInvalid = {
	valid: false;
	error: string;
};

export type JWTResult = JWTValid | JWTInvalid;

function base64UrlDecode(str: string): string {
	const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
	const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
	return atob(padded);
}

export function decodeJWT(token: string): JWTResult {
	const parts = token.trim().split(".");

	if (parts.length !== 3) {
		return {
			valid: false,
			error: `JWT inválido: esperado 3 partes separadas por ponto, encontrado ${parts.length}.`,
		};
	}

	try {
		const header = JSON.parse(base64UrlDecode(parts[0])) as Record<
			string,
			unknown
		>;
		const payload = JSON.parse(base64UrlDecode(parts[1])) as Record<
			string,
			unknown
		>;

		const exp = typeof payload.exp === "number" ? payload.exp : null;
		const iat = typeof payload.iat === "number" ? payload.iat : null;

		return {
			valid: true,
			header,
			payload,
			signature: parts[2],
			algorithm: typeof header.alg === "string" ? header.alg : "unknown",
			kid: typeof header.kid === "string" ? header.kid : null,
			claimCount: Object.keys(payload).length,
			isExpired: exp !== null && exp < Date.now() / 1000,
			expiresAt: exp !== null ? new Date(exp * 1000) : null,
			issuedAt: iat !== null ? new Date(iat * 1000) : null,
		};
	} catch {
		return {
			valid: false,
			error:
				"Não foi possível decodificar o token. Verifique se é um JWT válido.",
		};
	}
}
