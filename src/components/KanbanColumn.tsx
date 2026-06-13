import { Task } from "@/types";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";

interface Props {
  id: string;
  title: string;
  color: string;
  tasks: Task[];
  onDelete: (id: string) => void;
  onTaskClick: (task: Task) => void;
}

export default function KanbanColumn({ id, title, color, tasks, onDelete, onTaskClick }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div className={`flex flex-col rounded-2xl p-4 min-h-[500px] w-72 flex-shrink-0 transition-colors ${isOver ? "bg-indigo-50" : "bg-slate-50"}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${color}`} />
          <h3 className="font-semibold text-slate-700 text-sm">{title}</h3>
        </div>
        <span className="bg-slate-200 text-slate-600 text-xs font-bold px-2 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </div>

      <div ref={setNodeRef} className="flex flex-col gap-3 flex-1">
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onDelete={onDelete} onClick={onTaskClick} />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}