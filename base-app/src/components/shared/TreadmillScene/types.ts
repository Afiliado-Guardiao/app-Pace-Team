// O que aparece na tela do painel da esteira (LCD)
export interface ITreadmillDisplay {
	// Linha de cima, pequena ("TEMPO TOTAL", "PAUSADO")
	caption: string;
	// Número grande (o tempo)
	main: string;
	// Até 3 números embaixo (pace, km, passos)
	cells: readonly { label: string; value: string }[];
}
