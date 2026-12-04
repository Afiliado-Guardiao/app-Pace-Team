import React from "react";
import { Image, Text, View } from "react-native";

import { Button, InfoNote, Input } from "@/components/pace";

import { TREADMILL_COPY as C } from "../../constants";
import { useTreadmillFinish } from "../../hooks/useTreadmillFinish";
import { createTreadmillStyles } from "../../styles";

interface ITreadmillConfirmProps {
	estimatedKm: number;
	onBack: () => void;
	styles: ReturnType<typeof createTreadmillStyles>;
}

// Fim da esteira: a distância do painel, a foto do painel e salvar
export const TreadmillConfirm: React.FC<ITreadmillConfirmProps> = ({
	estimatedKm,
	onBack,
	styles,
}) => {
	const finish = useTreadmillFinish(estimatedKm);
	const photoLabel = finish.photoUri ? C.photoChange : C.photo;

	return (
		<View style={styles.confirm}>
			<View>
				<Text style={styles.title}>{C.confirmTitle}</Text>
				<Text style={styles.label}>{C.confirmSub}</Text>
			</View>
			<Input
				label={C.kmLabel}
				icon="gauge"
				type="number"
				value={finish.kmText}
				placeholder={C.kmPlaceholder}
				onChangeText={finish.setKmText}
				hint={finish.hint}
				error={finish.error}
				testID="treadmill-km"
				accessibilityLabel={C.kmLabel}
			/>
			<View style={styles.photoRow}>
				{finish.photoUri ? (
					<Image
						source={{ uri: finish.photoUri }}
						style={styles.photo}
						accessibilityLabel={C.photoDone}
					/>
				) : null}
				<View style={styles.photoActions}>
					<Button
						variant="glass"
						size="sm"
						icon="camera"
						onPress={finish.takePhoto}
						testID="treadmill-photo"
						accessibilityLabel={photoLabel}
					>
						{photoLabel}
					</Button>
					<Button
						variant="ghost"
						size="sm"
						icon="image"
						onPress={finish.pickPhoto}
						testID="treadmill-gallery"
						accessibilityLabel={C.photoGallery}
					>
						{C.photoGallery}
					</Button>
				</View>
			</View>
			<InfoNote icon="badge-check">{C.verifiedNote}</InfoNote>
			<InfoNote icon="info">{C.pointsNote}</InfoNote>
			<Button
				size="lg"
				fullWidth
				icon="check"
				onPress={finish.save}
				disabled={!finish.canSave}
				testID="treadmill-save"
				accessibilityLabel={C.save}
			>
				{finish.isSaving ? C.saving : C.save}
			</Button>
			<Button
				variant="ghost"
				size="sm"
				onPress={onBack}
				testID="treadmill-back"
				accessibilityLabel={C.back}
			>
				{C.back}
			</Button>
		</View>
	);
};
