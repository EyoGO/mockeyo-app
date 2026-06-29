import { useState } from "react";
import type { ListOptions } from "../../types/generation";

interface Props {
    value: ListOptions;
    onChange: (options: ListOptions) => void;
}

function ListOptionsFields({ value, onChange }: Props) {
    // Keep the raw text locally so commas and spaces type naturally;
    // the parsed array is what gets sent upstream.
    const [text, setText] = useState(value.values.join(", "));

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value;
        setText(raw);
        const values = raw
            .split(",")
            .map((v) => v.trim())
            .filter((v) => v.length > 0);
        onChange({ values });
    };

    return (
        <div className="list-options-inline">
            <div className="option-group option-group-wide">
                <label>Values (comma-separated)</label>
                <input
                    type="text"
                    value={text}
                    onChange={handleChange}
                    placeholder="admin, user, guest"
                />
            </div>
        </div>
    );
}

export default ListOptionsFields;
