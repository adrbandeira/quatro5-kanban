import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const tasks = await prisma.task.findMany({
    include: { member: true },
  });

  const members = await prisma.member.findMany({
    include: { tasks: true },
  });

  const now = new Date();

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((t) => t.status === "done");
  const completedOnTime = doneTasks.filter(
    (t) => t.dueDate && new Date(t.dueDate) >= new Date(t.updatedAt)
  ).length;
  const completedLate = doneTasks.length - completedOnTime;
  const overdue = tasks.filter(
    (t) => t.status !== "done" && t.dueDate && new Date(t.dueDate) < now
  ).length;
  const inProgress = tasks.filter((t) => t.status === "in_progress").length;
  const wip = inProgress;
  const completionRate =
    totalTasks > 0 ? Math.round((doneTasks.length / totalTasks) * 100) : 0;

  const tasksByMember = members.map((m) => ({
    member: {
      id: m.id,
      name: m.name,
      email: m.email,
      avatar: m.avatar,
      createdAt: m.createdAt.toISOString(),
    },
    total: m.tasks.length,
    done: m.tasks.filter((t: { status: string }) => t.status === "done").length,
  }));

  const statuses = ["backlog", "in_progress", "review", "done"];
  const avgTimeByStatus = statuses.map((status) => {
    const filtered = tasks.filter((t) => t.status === status);
    const avg =
      filtered.length > 0
        ? filtered.reduce((acc: number, t) => {
            const diff =
              (new Date(t.updatedAt).getTime() -
                new Date(t.createdAt).getTime()) /
              (1000 * 60 * 60 * 24);
            return acc + diff;
          }, 0) / filtered.length
        : 0;
    return { status, avgDays: Math.round(avg) };
  });

  return NextResponse.json({
    totalTasks,
    completedOnTime,
    completedLate,
    overdue,
    inProgress,
    completionRate,
    tasksByMember,
    avgTimeByStatus,
    wip,
  });
}