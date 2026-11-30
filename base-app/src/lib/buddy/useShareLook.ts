import { useMemo } from "react";

import { IShareLook, toShareLook } from "./shareLook";
import { useBuddyLook } from "./useBuddyLook";

// Bud que o atleta está usando agora (grátis ou do Buddy Studio), pronto
// para a bolinha do percurso: mapa ao vivo, story e post. O objeto só muda
// quando a cor ou os acessórios mudam.
export const useShareLook = (): IShareLook | null => {
	const { color, accessories } = useBuddyLook();
	const worn = accessories.join(",");
	return useMemo(
		() => toShareLook({ color, accessories: worn ? worn.split(",") : [] }),
		[color, worn],
	);
};
