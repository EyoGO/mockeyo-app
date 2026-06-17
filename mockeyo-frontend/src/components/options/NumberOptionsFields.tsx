import type { NumberOptions }
    from "../../types/generation";

interface Props {
    value: NumberOptions;
    onChange: (options: NumberOptions) => void;
}

function NumberOptionsFields({
                                 value,
                                 onChange
                             }: Props) {

    return (
        <div className="number-options-inline">

            <div className="option-group">
                <label>Min</label>

                <input
                    type="number"
                    value={value.min}
                    onChange={(e) =>
                        onChange({
                            ...value,
                            min: Number(e.target.value)
                        })
                    }
                />
            </div>

            <div className="option-group">
                <label>Max</label>

                <input
                    type="number"
                    value={value.max}
                    onChange={(e) =>
                        onChange({
                            ...value,
                            max: Number(e.target.value)
                        })
                    }
                />
            </div>

            <div className="option-group">
                <label>Subtype</label>

                <select
                    value={value.subtype}
                    onChange={(e) =>
                        onChange({
                            ...value,
                            subtype: e.target.value as
                                "INT" |
                                "LONG" |
                                "DOUBLE"
                        })
                    }
                >
                    <option value="INT">INT</option>
                    <option value="LONG">LONG</option>
                    <option value="DOUBLE">DOUBLE</option>
                </select>
            </div>

        </div>
    );
}

export default NumberOptionsFields;