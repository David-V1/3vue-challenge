import { useCallback, useEffect, useState } from "react";

export type Fetcher<T> = (signal: AbortSignal) => Promise<T>;

export interface UseFetchResult<T> {
	data: T | undefined;
	error: Error | undefined;
	loading: boolean;
	reload: () => void;
}

/** Outcome of one request */
interface Settled<T> {
	fetcher: Fetcher<T>;
	attempt: number;
	data?: T;
	error?: Error;
}

const toError = (value: unknown): Error => (value instanceof Error ? value : new Error(String(value)));

export const useFetch = <T>(fetcher: Fetcher<T>): UseFetchResult<T> => {
	const [attempt, setAttempt] = useState(0); // retry counter state
	const [settled, setSettled] = useState<Settled<T> | null>(null);

	useEffect(() => {
		const controller = new AbortController();

		// Ignore results once aborted: covers unmount, superseded requests,
		// Strict Mode's dev-only double effect, and fetchers that ignore the signal.
		fetcher(controller.signal).then(
			(data) => {
				if (!controller.signal.aborted) setSettled({ fetcher, attempt, data });
			},
			(error: unknown) => {
				if (!controller.signal.aborted) setSettled({ fetcher, attempt, error: toError(error) });
			}
		);

		return () => controller.abort();
	}, [fetcher, attempt]);

	// Retry edge case
	const reload = useCallback(() => setAttempt((n) => n + 1), []);

	// Loading is derived: a result counts only if it belongs to the current request.
	const current = settled?.fetcher === fetcher && settled.attempt === attempt ? settled : null;

	return {
		data: current?.data,
		error: current?.error,
		loading: current === null,
		reload
	};
};
