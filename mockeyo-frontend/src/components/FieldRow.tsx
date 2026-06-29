import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { FieldEntry, FieldOptions, FieldType } from "../types/generation";
import { FIELD_TYPES } from "../types/generation";
import { FIELD_DEFAULTS } from "../utils/fieldDefaults";
import OptionsColumn from "./options/OptionsColumn";

interface Props {
    field: FieldEntry;
    index: number;
    onChange: (index: number, field: FieldEntry) => void;
    onRemove: (index: number) => void;
}

function FieldRow({ field, index, onChange, onRemove }: Props) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: field._id });

    const style = {
        transform: CSS.Translate.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
        zIndex: isDragging ? 1 : undefined,
    };

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(index, { ...field, name: e.target.value });
    };

    const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newType = e.target.value as FieldType;
        onChange(index, {
            ...field,
            type: newType,
            options: FIELD_DEFAULTS[newType],
        });
    };

    const handleOptionsChange = (options: FieldOptions) => {
        onChange(index, { ...field, options });
    };

    const hasOptions = field.type === "NUMBER" || field.type === "DATE" || field.type === "LIST";

    return (
        <div className="field-row" ref={setNodeRef} style={style}>

            <div className="field-row-main">
                <div className="drag-column" {...attributes} {...listeners}>⋮⋮</div>

                <div className="name-column">
                    <input
                        type="text"
                        value={field.name}
                        onChange={handleNameChange}
                        placeholder="Field name"
                        className={field.name.trim() === "" ? "input-invalid" : ""}
                    />
                </div>

                <div className="type-column">
                    <select value={field.type} onChange={handleTypeChange}>
                        {FIELD_TYPES.map((type) => (
                            <option key={type} value={type}>{type.replace(/_/g, " ")}</option>
                        ))}
                    </select>
                </div>

                <div className="remove-column">
                    <button className="remove-btn" onClick={() => onRemove(index)}>✕</button>
                </div>
            </div>

            {hasOptions && (
                <div className="field-row-options">
                    <OptionsColumn field={field} onChange={handleOptionsChange} />
                </div>
            )}

        </div>
    );
}

export default FieldRow;
