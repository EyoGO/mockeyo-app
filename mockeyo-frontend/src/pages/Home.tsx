import { useState, useEffect } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import ResultView from "../components/ResultView";
import { api } from "../services/api";
import type { FieldEntry, GenerationRequest } from "../types/generation";
import { downloadJson, downloadCsv } from "../utils/export";
import { extractErrors } from "../utils/apiError";
import FieldList from "../components/FieldList.tsx";
import Header from "../components/Header.tsx";

const STORAGE_KEY_COUNT  = "mockeyo-count";
const STORAGE_KEY_FIELDS = "mockeyo-fields";

function loadCount(): number {
    const saved = localStorage.getItem(STORAGE_KEY_COUNT);
    return saved ? Number(saved) : 5;
}

function loadFields(): FieldEntry[] {
    try {
        const saved = localStorage.getItem(STORAGE_KEY_FIELDS);
        if (saved) return JSON.parse(saved) as FieldEntry[];
    } catch {
        // ignore corrupted storage
    }
    return [{ _id: crypto.randomUUID(), name: "email", type: "EMAIL" }];
}

function Home() {
    const [count, setCount] = useState<number>(loadCount);
    const [fields, setFields] = useState<FieldEntry[]>(loadFields);

    const [result, setResult] = useState<Record<string, unknown>[] | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const [errors, setErrors] = useState<string[]>([]);
    const [isWakingUp, setIsWakingUp] = useState(false);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY_COUNT, String(count));
    }, [count]);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY_FIELDS, JSON.stringify(fields));
    }, [fields]);

    const addField = () => {
        setFields([...fields, { _id: crypto.randomUUID(), name: "", type: "NAME" }]);
    };

    const updateField = (index: number, updated: FieldEntry) => {
        const newFields = [...fields];
        newFields[index] = updated;
        setFields(newFields);
    };

    const removeField = (index: number) => {
        setFields(fields.filter((_, i) => i !== index));
    };

    const reorderFields = (activeId: string, overId: string) => {
        const oldIndex = fields.findIndex(f => f._id === activeId);
        const newIndex = fields.findIndex(f => f._id === overId);
        setFields(arrayMove(fields, oldIndex, newIndex));
    };

    const PREVIEW_LIMIT = 20;

    const buildRequest = (): GenerationRequest => ({
        count,
        fields: fields.map(({ _id: _, ...rest }) => rest),
    });

    const validateFields = (): string[] => {
        const errs: string[] = [];

        fields.forEach((f, i) => {
            if (!f.name.trim()) errs.push(`Field ${i + 1}: name must not be blank`);
        });

        const seen = new Set<string>();
        fields.forEach((f) => {
            const name = f.name.trim();
            if (!name) return;
            if (seen.has(name)) errs.push(`Duplicate field name: "${name}"`);
            seen.add(name);
        });

        return errs;
    };

    const withErrorHandling = async (action: () => Promise<void>, setLoading?: (v: boolean) => void) => {
        setErrors([]);
        const validationErrors = validateFields();
        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }
        setLoading?.(true);
        const wakeTimer = setTimeout(() => setIsWakingUp(true), 3000);
        try {
            await action();
        } catch (error) {
            setErrors(await extractErrors(error));
        } finally {
            clearTimeout(wakeTimer);
            setIsWakingUp(false);
            setLoading?.(false);
        }
    };

    const handlePreview = async () => {
        if (isLoading) return;
        setIsLoading(true);
        await withErrorHandling(async () => {
            setResult(null);
            const previewRequest = { ...buildRequest(), count: Math.min(count, PREVIEW_LIMIT) };
            const response = await api.post("/generate/preview", previewRequest);
            setResult(response.data);
        });
        setIsLoading(false);
    };

    return (
        <div className="app-container">
            <div className="top-bar">
                <Header />
            </div>

            <div className="controls">
                <label>Record Count</label>
                <input
                    type="number"
                    min={1}
                    max={1_000_000}
                    value={count}
                    onChange={(e) => setCount(Number(e.target.value))}
                />
                {(count < 1 || count > 1_000_000) && (
                    <span className="input-error">Must be between 1 and 1 000 000</span>
                )}
            </div>

            <FieldList
                fields={fields}
                onChange={updateField}
                onRemove={removeField}
                onReorder={reorderFields}
            />

            <div className="action-buttons">
                <button className="btn-secondary" onClick={addField}>+ Add Field</button>
                <button onClick={handlePreview} disabled={isLoading}>
                    {isLoading ? "Loading…" : "Preview"}
                </button>
                <div className="action-divider" />
                <button className="btn-secondary" disabled={isDownloading} onClick={() => withErrorHandling(() => downloadJson(buildRequest()), setIsDownloading)}>
                    {isDownloading ? "Downloading…" : "↓ JSON"}
                </button>
                <button className="btn-secondary" disabled={isDownloading} onClick={() => withErrorHandling(() => downloadCsv(buildRequest()), setIsDownloading)}>
                    {isDownloading ? "Downloading…" : "↓ CSV"}
                </button>
            </div>

            {isWakingUp && (
                <div className="info-notice">
                    Waking up the server… The backend sleeps when idle (free hosting), so the first
                    request can take up to a minute. Following requests are fast.
                </div>
            )}

            {errors.length > 0 && (
                <ul className="error-list">
                    {errors.map((e, i) => <li key={i}>{e}</li>)}
                </ul>
            )}

            {result && <ResultView result={result} totalCount={count} />}
        </div>
    );
}

export default Home;
