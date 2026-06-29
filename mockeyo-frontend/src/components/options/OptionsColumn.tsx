import type { FieldDefinition, FieldOptions, FieldType, NumberOptions, DateOptions, ListOptions } from "../../types/generation";
import NumberOptionsFields from "./NumberOptionsFields";
import DateOptionsFields from "./DateOptionsFields";
import ListOptionsFields from "./ListOptionsFields";
import type { ReactNode } from "react";

type OptionsRenderer = (field: FieldDefinition, onChange: (opts: FieldOptions) => void) => ReactNode;

const OPTIONS_REGISTRY: Partial<Record<FieldType, OptionsRenderer>> = {
    NUMBER: (field, onChange) => (
        <NumberOptionsFields
            value={field.options as NumberOptions}
            onChange={onChange as (o: NumberOptions) => void}
        />
    ),
    DATE: (field, onChange) => (
        <DateOptionsFields
            value={field.options as DateOptions}
            onChange={onChange as (o: DateOptions) => void}
        />
    ),
    LIST: (field, onChange) => (
        <ListOptionsFields
            value={field.options as ListOptions}
            onChange={onChange as (o: ListOptions) => void}
        />
    ),
};

interface Props {
    field: FieldDefinition;
    onChange: (options: FieldOptions) => void;
}

function OptionsColumn({ field, onChange }: Props) {
    const renderer = OPTIONS_REGISTRY[field.type];
    if (!renderer) return null;
    return renderer(field, onChange);
}

export default OptionsColumn;
