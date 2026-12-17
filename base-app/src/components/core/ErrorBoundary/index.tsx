import React, { Component, ReactNode } from "react";

import { ErrorFallback } from "./ErrorFallback";
import { IErrorBoundaryProps, IErrorBoundaryState } from "./types";

// Error Boundaries exigem class components até que o React ofereça alternativa funcional
export class ErrorBoundary extends Component<IErrorBoundaryProps, IErrorBoundaryState> {
	constructor(props: IErrorBoundaryProps) {
		super(props);
		this.state = {
			hasError: false,
			error: null,
			componentStack: null,
		};
	}

	static getDerivedStateFromError(error: Error): Partial<IErrorBoundaryState> {
		return {
			hasError: true,
			error,
		};
	}

	// Guarda onde o erro aconteceu (telas e componentes) para mostrar na tela de
	// erro: no celular não há outro jeito de saber a causa de um erro do Android
	componentDidCatch(_error: Error, errorInfo: React.ErrorInfo) {
		this.setState({ componentStack: errorInfo.componentStack ?? null });
	}

	resetError = () => {
		this.setState({
			hasError: false,
			error: null,
			componentStack: null,
		});
	};

	render(): ReactNode {
		if (this.state.hasError && this.state.error) {
			return (
				<ErrorFallback
					error={this.state.error}
					componentStack={this.state.componentStack}
					resetError={this.resetError}
				/>
			);
		}

		return this.props.children;
	}
}

export * from "./types";
