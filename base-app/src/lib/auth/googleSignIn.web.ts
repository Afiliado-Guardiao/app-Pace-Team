// Prévia web: sem login com Google (o módulo é só do iPhone e do Android)
export type IGoogleSignInResult = "ok" | "cancelled" | "unavailable";

export function signInWithGoogleNative(): Promise<IGoogleSignInResult> {
	return Promise.resolve("unavailable");
}
