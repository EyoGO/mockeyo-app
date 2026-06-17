import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragEndEvent,
} from "@dnd-kit/core";
import {
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { FieldEntry } from "../types/generation";
import FieldRow from "./FieldRow";

interface Props {
    fields: FieldEntry[];
    onChange: (index: number, field: FieldEntry) => void;
    onRemove: (index: number) => void;
    onReorder: (activeId: string, overId: string) => void;
}

function FieldList({ fields, onChange, onRemove, onReorder }: Props) {
    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (over && active.id !== over.id) {
            onReorder(active.id as string, over.id as string);
        }
    };

    return (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={fields.map(f => f._id)} strategy={verticalListSortingStrategy}>
                <div className="field-table">
                    <div className="field-header">
                        <div className="drag-column"></div>
                        <div className="name-column">Field Name</div>
                        <div className="type-column">Type</div>
                        <div className="remove-column"></div>
                    </div>

                    {fields.length === 0 ? (
                        <div className="field-empty">
                            No fields yet — click <strong>+ Add Field</strong> to get started.
                        </div>
                    ) : (
                        fields.map((field, index) => (
                            <FieldRow
                                key={field._id}
                                field={field}
                                index={index}
                                onChange={onChange}
                                onRemove={onRemove}
                            />
                        ))
                    )}
                </div>
            </SortableContext>
        </DndContext>
    );
}

export default FieldList;
