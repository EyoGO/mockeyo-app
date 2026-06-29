export interface NumberOptions {
    min: number;
    max: number;
    subtype: "INT" | "LONG" | "DOUBLE";
}

export interface DateOptions {
    from: string;
    to: string;
    format: string;
}

export interface ListOptions {
    values: string[];
}

export type FieldOptions =
    | NumberOptions
    | DateOptions
    | ListOptions
    | undefined;

export const FIELD_TYPES = [
    "NAME", "EMAIL", "PHONE", "NUMBER", "ADDRESS",
    "UUID", "BOOLEAN", "DATE", "COMPANY", "CITY",
    "COUNTRY", "USERNAME", "PASSWORD", "URL", "LIST",
    "CURRENCY", "CURRENCY_CODE", "CURRENCY_NUMERIC_CODE", "CURRENCY_SYMBOL",
] as const;

export type FieldType = typeof FIELD_TYPES[number];

export interface FieldDefinition {
    name: string;
    type: FieldType;
    options?: FieldOptions;
}

// FieldEntry is the local UI representation — _id is used as a stable React key
// and is stripped before sending to the API
export interface FieldEntry extends FieldDefinition {
    _id: string;
}

export interface GenerationRequest {
    count: number;
    fields: FieldDefinition[];
}