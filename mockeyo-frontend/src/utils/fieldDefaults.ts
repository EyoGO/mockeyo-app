import type { FieldOptions, FieldType } from "../types/generation";

export const FIELD_DEFAULTS: Partial<Record<FieldType, FieldOptions>> = {
    NUMBER: { min: 0, max: 100, subtype: "INT" },
    DATE: { from: "2020-01-01T00:00", to: "2025-01-01T00:00", format: "yyyy-MM-dd" },
    LIST: { values: ["admin", "user", "guest"] },
};
