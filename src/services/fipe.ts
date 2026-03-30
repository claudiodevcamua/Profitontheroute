const BASE_URL = 'https://parallelum.com.br/fipe/api/v1/carros';

export const getMarcas = async () => {
  const res = await fetch(`${BASE_URL}/marcas`);
  return res.json();
};

export const getModelos = async (marcaId: string) => {
  const res = await fetch(`${BASE_URL}/marcas/${marcaId}/modelos`);
  const data = await res.json();
  return data.modelos;
};

export const getAnos = async (marcaId: string, modeloId: string) => {
  const res = await fetch(
    `${BASE_URL}/marcas/${marcaId}/modelos/${modeloId}/anos`
  );
  return res.json();
};