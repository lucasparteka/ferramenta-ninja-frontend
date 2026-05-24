const API = "https://parallelum.com.br/fipe/api/v1";

export type TipoVeiculo = "carros" | "motos" | "caminhoes";

export async function getMarcas(
	tipo: TipoVeiculo,
): Promise<{ nome: string; codigo: string }[]> {
	const res = await fetch(`${API}/${tipo}/marcas`);
	if (!res.ok) throw new Error("Falha ao buscar marcas");
	const data = (await res.json()) as { codigo: number; nome: string }[];
	return data.map((d) => ({ nome: d.nome, codigo: String(d.codigo) }));
}

export async function getModelos(
	tipo: TipoVeiculo,
	codMarca: string,
): Promise<{ nome: string; codigo: number }[]> {
	const res = await fetch(`${API}/${tipo}/marcas/${codMarca}/modelos`);
	if (!res.ok) throw new Error("Falha ao buscar modelos");
	const data = (await res.json()) as {
		modelos: { codigo: number; nome: string }[];
	};
	return data.modelos.map((m) => ({ nome: m.nome, codigo: m.codigo }));
}

export async function getAnos(
	tipo: TipoVeiculo,
	codMarca: string,
	codModelo: string,
): Promise<{ nome: string; codigo: string }[]> {
	const res = await fetch(
		`${API}/${tipo}/marcas/${codMarca}/modelos/${codModelo}/anos`,
	);
	if (!res.ok) throw new Error("Falha ao buscar anos");
	const data = (await res.json()) as { codigo: string; nome: string }[];
	return data.map((d) => ({ nome: d.nome, codigo: d.codigo }));
}

export async function getPreco(
	tipo: TipoVeiculo,
	codMarca: string,
	codModelo: string,
	ano: string,
): Promise<{
	valor: string;
	marca: string;
	modelo: string;
	anoModelo: number;
	combustivel: string;
	codigoFipe: string;
	mesReferencia: string;
	tipoVeiculo: number;
	siglaCombustivel: string;
}> {
	const res = await fetch(
		`${API}/${tipo}/marcas/${codMarca}/modelos/${codModelo}/anos/${ano}`,
	);
	if (!res.ok) throw new Error("Falha ao consultar preço");
	const d = (await res.json()) as {
		Valor: string;
		Marca: string;
		Modelo: string;
		AnoModelo: number;
		Combustivel: string;
		CodigoFipe: string;
		MesRef: string;
		TipoVeiculo: number;
		SiglaCombustivel: string;
	};
	return {
		valor: d.Valor,
		marca: d.Marca,
		modelo: d.Modelo,
		anoModelo: d.AnoModelo,
		combustivel: d.Combustivel,
		codigoFipe: d.CodigoFipe,
		mesReferencia: d.MesRef.trim(),
		tipoVeiculo: d.TipoVeiculo,
		siglaCombustivel: d.SiglaCombustivel,
	};
}
