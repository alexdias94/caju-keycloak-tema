export type AmbienteVisivel =
  | { id: 'desenvolvimento'; rotulo: 'Desenvolvimento' }
  | { id: 'homologacao'; rotulo: 'Homologação' }
  | { id: 'qualidade'; rotulo: 'Qualidade' };

export function identificarAmbiente(
  urlDaTela: string,
  clientIdInformado?: string | null,
): AmbienteVisivel | null {
  let url: URL;

  try {
    url = new URL(urlDaTela);
  } catch {
    return null;
  }


  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  const clientId =
    clientIdInformado?.trim() ||
    url.searchParams.get('client_id')?.trim() ||
    '';

  // O host de desenvolvimento identifica sozinho esse ambiente.
  if (host === 'sso-dev.web.enfam.jus.br') {
    return { id: 'desenvolvimento', rotulo: 'Desenvolvimento' };
  }

  // O host é compartilhado: o client_id diferencia os dois ambientes.
  if (host === 'sso-hom.web.enfam.jus.br' && clientId === 'caju') {
    return { id: 'homologacao', rotulo: 'Homologação' };
  }

  if (host === 'sso-hom.web.enfam.jus.br' && clientId === 'caju_qa') {
    return { id: 'qualidade', rotulo: 'Qualidade' };
  }

  // Inclui produção, clientes inesperados e combinações incompatíveis.
  return { id: 'desenvolvimento', rotulo: 'Desenvolvimento' };;
}
