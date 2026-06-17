import type { DateOptions } from "../../types/generation";

interface Props {
    value: DateOptions;
    onChange: (options: DateOptions) => void;
}

function DateOptionsFields({ value, onChange }: Props) {

    return (
        <div className="date-options-inline">

            <div className="option-group">
                <label>From</label>
                <input
                    type="datetime-local"
                    value={value.from}
                    onChange={(e) =>
                        onChange({
                            ...value,
                            from: e.target.value
                        })
                    }
                />
            </div>

            <div className="option-group">
                <label>To</label>
                <input
                    type="datetime-local"
                    value={value.to}
                    onChange={(e) =>
                        onChange({
                            ...value,
                            to: e.target.value
                        })
                    }
                />
            </div>

            <div className="option-group">
                <label>Format</label>
                <input
                    type="text"
                    placeholder="yyyy-MM-dd"
                    value={value.format}
                    onChange={(e) =>
                        onChange({
                            ...value,
                            format: e.target.value
                        })
                    }
                />
            </div>

        </div>
    );
}

export default DateOptionsFields;