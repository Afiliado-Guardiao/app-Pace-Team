// Arte da esteira (imagem do dono do app), em pixels da imagem: painel com a
// tela em cima, lona e o pé embaixo. A imagem é mais alta que a tela do
// celular: sobra embaixo para telas compridas.
export const TREADMILL_ART = { width: 722, height: 1656 } as const;

// Moldura do cartão (compartilhar/postar): mostra a arte até aqui
export const TREADMILL_VB = { width: 722, height: 1400 } as const;

// Margem escondida nas bordas: o corpo balança sem abrir fresta
export const OVERSCAN = 10;

// Lona: começa logo abaixo do painel; a textura se repete a cada BELT_TILE
export const BELT = { top: 740, tile: 220 } as const;

// Perna direita na arte (o recorte passa do pé da tela, para a calça não
// abrir buraco quando a perna sobe). A esquerda é o espelho em MIRROR_X.
export const LEG = { x: 321, y: 907, width: 307, height: 929 } as const;
export const MIRROR_X = 359;

// Passada (uma volta = 2 pisadas, ~170 passos/min). Cada pé: pisa na
// frente e a lona leva PLANT para trás (até plantEnd); o calcanhar sobe e o
// pé sai por baixo da tela (kick, até kickEnd); a perna volta pela frente,
// dobrada e mais perto de quem olha (lift), e pisa de novo.
// A lona anda 2 texturas por volta: plant = 2 × tile × plantEnd.
export const STRIDE = {
	plant: 2 * BELT.tile * 0.42,
	plantEnd: 0.42,
	kickEnd: 0.62,
	kick: 420,
	cycleMs: 700,
	lift: 0.12,
	push: 0.16,
	fold: 0.4,
	tilt: 2.5,
	sway: 5,
	bob: 5,
} as const;
export const BELT_PER_CYCLE = 2 * BELT.tile;

// Pose parada (compartilhar/postar): passada aberta, um pé na frente e o
// outro atrás, os dois aparecendo no cartão
export const STILL_PROGRESS = 0.92;

// Tela do painel (LCD) na arte: onde aparecem tempo, pace e km
export const SCREEN = {
	cx: 357,
	caption: 331,
	main: 408,
	value: 458,
	label: 477,
	cells: [213, 357, 502],
} as const;

export const TREADMILL_INK = {
	lcdGlow: "#f9ac52",
	shade: "#000000",
} as const;
