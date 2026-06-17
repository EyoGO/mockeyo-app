import { api } from "../services/api";
import type { GenerationRequest } from "../types/generation";

function triggerBlobDownload(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

export async function downloadJson(request: GenerationRequest) {
    const response = await api.post("/generate/download/json", request, { responseType: "blob" });
    triggerBlobDownload(response.data, "mockeyo-data.json");
}

export async function downloadCsv(request: GenerationRequest) {
    const response = await api.post("/generate/download/csv", request, { responseType: "blob" });
    triggerBlobDownload(response.data, "mockeyo-data.csv");
}
