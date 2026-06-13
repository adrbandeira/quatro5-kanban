"use client";

import { useEffect, useState, useCallback } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import KanbanColumn from "@/components/KanbanColumn";
import TaskModal from "@/components/TaskModal";
import { Task, Member } from "@/types";
import { Plus, LayoutDashboard } from "lucide-react";
import Link from "next/link";

const COLUMNS = [
  { id: "backlog", title: "Backlog", color: "bg-slate-400" },
  { id: "in_progress", title: "Em andamento", color: "bg-blue-400" },
  { id: "review", title: "Em revisão", color: "bg-amber-400" },
  { id: "done", title: "Concluído", color: "bg-emerald-400" },
];

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const fetchTasks = useCallback(async () => {
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(data);
  }, []);

  useEffect(() => {
    fetchTasks();
    fetch("/api/members").then((r) => r.json()).then(setMembers);
  }, [fetchTasks]);

  function getTasksByStatus(status: string) {
    return tasks.filter((t) => t.status === status);
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeTask = tasks.find((t) => t.id === active.id);
    if (!activeTask) return;

    const overId = over.id as string;
    const newStatus = COLUMNS.find((c) => c.id === overId)
      ? overId
      : tasks.find((t) => t.id === overId)?.status;

    if (!newStatus) return;

    if (activeTask.status !== newStatus) {
      setTasks((prev) =>
        prev.map((t) => (t.id === activeTask.id ? { ...t, status: newStatus as Task["status"] } : t))
      );
      await fetch(`/api/tasks/${activeTask.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
    } else {
      const colTasks = getTasksByStatus(newStatus);
      const oldIndex = colTasks.findIndex((t) => t.id === active.id);
      const newIndex = colTasks.findIndex((t) => t.id === over.id);
      if (oldIndex !== newIndex) {
        const reordered = arrayMove(colTasks, oldIndex, newIndex);
        setTasks((prev) => [
          ...prev.filter((t) => t.status !== newStatus),
          ...reordered,
        ]);
      }
    }
  }

  async function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;
    const activeTask = tasks.find((t) => t.id === active.id);
    if (!activeTask) return;
    const overId = over.id as string;
    const newStatus = COLUMNS.find((c) => c.id === overId)
      ? overId
      : tasks.find((t) => t.id === overId)?.status;
    if (newStatus && activeTask.status !== newStatus) {
      setTasks((prev) =>
        prev.map((t) => (t.id === activeTask.id ? { ...t, status: newStatus as Task["status"] } : t))
      );
    }
  }

  async function handleDelete(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
  }

  async function handleSave(data: Partial<Task>) {
    if (editingTask) {
      const res = await fetch(`/api/tasks/${editingTask.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const updated = await res.json();
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } else {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const created = await res.json();
      setTasks((prev) => [...prev, created]);
    }
    setEditingTask(undefined);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 to-indigo-50">
      <header className="bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Quatro5 Kanban</h1>
          <p className="text-xs text-slate-400">Gestão de atividades do time</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-sm text-slate-600 hover:text-indigo-600 border border-slate-200 rounded-lg px-4 py-2 hover:border-indigo-300 transition"
          >
            <LayoutDashboard size={16} />
            Dashboard
          </Link>
          <button
            onClick={() => { setEditingTask(undefined); setShowModal(true); }}
            className="flex items-center gap-2 bg-indigo-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <Plus size={16} />
            Nova tarefa
          </button>
        </div>
      </header>

      <div className="px-8 py-6 overflow-x-auto">
        <DndContext sensors={sensors} onDragEnd={handleDragEnd} onDragOver={handleDragOver}>
          <div className="flex gap-5 min-w-max">
            {COLUMNS.map((col) => (
              <KanbanColumn
                key={col.id}
                id={col.id}
                title={col.title}
                color={col.color}
                tasks={getTasksByStatus(col.id)}
                onDelete={handleDelete}
                onTaskClick={(task) => { setEditingTask(task); setShowModal(true); }}
              />
            ))}
          </div>
        </DndContext>
      </div>

      {showModal && (
        <TaskModal
          task={editingTask}
          members={members}
          onClose={() => { setShowModal(false); setEditingTask(undefined); }}
          onSave={handleSave}
        />
      )}
    </main>
  );
}