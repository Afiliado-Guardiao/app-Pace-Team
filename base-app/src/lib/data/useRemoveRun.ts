import { Alert } from "react-native";

import { IRun } from "@/lib/pace";

import { DATA_COPY } from "./copy";
import { useDeleteRun } from "./useDeleteRun";

// Corrida validada vale pontos: pergunta antes de apagar
const confirmValid = (): Promise<boolean> =>
	new Promise((resolve) => {
		Alert.alert(DATA_COPY.removeTitle, DATA_COPY.removeBody, [
			{
				text: DATA_COPY.removeCancel,
				style: "cancel",
				onPress: () => {
					resolve(false);
				},
			},
			{
				text: DATA_COPY.removeConfirm,
				style: "destructive",
				onPress: () => {
					resolve(true);
				},
			},
		]);
	});

interface IUseRemoveRunReturn {
	// true = excluiu; false = desistiu ou deu erro (a linha volta)
	remove: (run: IRun) => Promise<boolean>;
}

// Excluir corrida arrastando no Histórico e no Perfil
export const useRemoveRun = (): IUseRemoveRunReturn => {
	const deleteRun = useDeleteRun();

	return {
		remove: async (run) => {
			if (typeof run.id !== "string") return false;
			if (run.status === "valid" && !(await confirmValid())) return false;
			try {
				await deleteRun.mutateAsync(run.id);
				return true;
			} catch {
				return false;
			}
		},
	};
};
