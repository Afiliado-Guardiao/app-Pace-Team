// Resumo técnico do erro para a tela de erro: as primeiras linhas de onde o
// código quebrou e os componentes em volta. Com um print disso dá para achar a
// causa sem cabo nem ferramenta no celular.
const MAX_STACK_LINES = 5;
const MAX_COMPONENTS = 10;

const firstLines = (text: string | null | undefined, max: number): string[] =>
	(text ?? "")
		.split("\n")
		.map((line) => line.trim())
		.filter((line) => line !== "")
		.slice(0, max);

export const buildErrorTrail = (error: Error, componentStack: string | null): string => {
	const stack = firstLines(error.stack, MAX_STACK_LINES + 1).filter(
		(line) => !line.startsWith(error.name),
	);
	const components = firstLines(componentStack, MAX_COMPONENTS).map((line) =>
		line.replace(/^at\s+/, "").replace(/\s*\(.*\)$/, ""),
	);
	return [...stack.slice(0, MAX_STACK_LINES), "—", components.join(" ‹ ")].join("\n");
};
