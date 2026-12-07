export const API_URL = "https://code-interview-challenge-default-rtdb.firebaseio.com/modules.json";

export class ApiError extends Error {
	readonly status: number;

	constructor(status: number) {
		super(`Request failed with status ${status}`);
		this.name = "ApiError";
		this.status = status;
	}
}

export const apiGet = async (url: string, signal?: AbortSignal): Promise<unknown> => {
	const response = await fetch(url, { signal });
	if (!response.ok) throw new ApiError(response.status);
	return response.json();
};
