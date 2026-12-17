// Mapa do Android: quadradinhos gratuitos do OpenStreetMap (sem chave e sem
// conta de pagamento). A política de uso do OSM pede um nome de app no
// pedido e o crédito "© OpenStreetMap" visível no mapa.
export const TILE_URL = (z: number, x: number, y: number): string =>
	`https://tile.openstreetmap.org/${String(z)}/${String(x)}/${String(y)}.png`;

export const TILE_HEADERS = {
	"User-Agent": "PACE-TEAM-Android/1.0 (+https://afiliado-guardiao.github.io/app-Pace-Team/)",
};

export const ATTRIBUTION = "© OpenStreetMap";

// Escurece o mapa claro do OSM para combinar com o app (preto)
export const DIM_OPACITY = 0.62;

// Margem ao enquadrar a rota (igual ao iPhone)
export const EDGE = 40;
// Zoom ao seguir o atleta e ao tocar na mira
export const FOLLOW_ZOOM = 17;
// Sem nenhum ponto: São Paulo, de longe
export const FALLBACK_CENTER = [-23.5855, -46.6565] as const;
export const FALLBACK_ZOOM = 14;
