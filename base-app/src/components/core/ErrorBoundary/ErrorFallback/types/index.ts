export interface IErrorFallbackProps {
	error: Error;
	componentStack: string | null;
	resetError: () => void;
}
