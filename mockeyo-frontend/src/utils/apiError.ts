import axios from "axios";

export async function extractErrors(error: unknown): Promise<string[]> {
    if (axios.isAxiosError(error) && error.response) {
        const data = error.response.data;
        if (data?.errors) {
            return data.errors as string[];
        }
        if (data instanceof Blob || typeof data?.text === "function") {
            try {
                const text = await (data as Blob).text();
                const parsed = JSON.parse(text);
                if (parsed?.errors) return parsed.errors as string[];
            } catch {
                // fall through
            }
        }
    }
    return ["Unexpected error. Please try again."];
}
