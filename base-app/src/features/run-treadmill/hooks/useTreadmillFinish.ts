import { useState } from "react";

import { useRouter } from "expo-router";

import { runPayload, useSaveRun } from "@/lib/data";
import { pickFromCamera, pickFromGallery } from "@/lib/media";
import { formatKm } from "@/lib/pace";
import { checkTreadmillKm, maxTreadmillKm, parseKm, useRunStore } from "@/lib/run";
import { uploadPhoto } from "@/lib/supabase";
import { IS_PREVIEW } from "@/constants/preview";
import { ROUTES } from "@/constants/routes";

import { TREADMILL_COPY as C } from "../constants";

interface IUseTreadmillFinishReturn {
	kmText: string;
	setKmText: (text: string) => void;
	hint: string;
	error: string | undefined;
	photoUri: string | null;
	isSaving: boolean;
	canSave: boolean;
	takePhoto: () => void;
	pickPhoto: () => void;
	save: () => void;
}

// Fim da esteira: a distância do painel (até 30% acima da estimativa pelos
// passos), a foto do painel (selo Comprovada) e o salvamento.
export const useTreadmillFinish = (estimatedKm: number): IUseTreadmillFinishReturn => {
	const router = useRouter();
	const saveRun = useSaveRun();
	const [kmText, setKmText] = useState(() => (estimatedKm > 0 ? formatKm(estimatedKm, 2) : ""));
	const [photoUri, setPhotoUri] = useState<string | null>(null);
	const [isSaving, setIsSaving] = useState(false);
	const km = parseKm(kmText);
	const check = checkTreadmillKm(km, estimatedKm);
	const max = formatKm(maxTreadmillKm(estimatedKm), 2);
	const errors = { ok: undefined, empty: C.kmEmpty, tooFar: C.kmTooFar(max) };

	const save = (): void => {
		if (km === null || check !== "ok" || isSaving) return;
		setIsSaving(true);
		void (async () => {
			const result = useRunStore.getState().finish({ km, estimatedKm, proofUri: photoUri });
			// Sem internet a foto fica de fora (a corrida salva do mesmo jeito)
			const proofPath =
				photoUri && !IS_PREVIEW ? await uploadPhoto(photoUri).catch(() => null) : null;
			saveRun.mutate({ ...runPayload(result), proofPath });
			router.replace(ROUTES.RUN_SUMMARY);
		})();
	};

	return {
		kmText,
		setKmText,
		hint: C.kmHint(max, formatKm(estimatedKm, 2)),
		error: kmText.trim() === "" ? undefined : errors[check],
		photoUri,
		isSaving,
		canSave: check === "ok" && !isSaving,
		takePhoto: () => {
			void pickFromCamera().then((r) => {
				if (r.status === "picked") setPhotoUri(r.uri);
			});
		},
		pickPhoto: () => {
			void pickFromGallery().then((r) => {
				if (r.status === "picked") setPhotoUri(r.uri);
			});
		},
		save,
	};
};
