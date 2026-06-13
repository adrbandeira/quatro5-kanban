"use client";

import { useEffect, useState } from "react";
import { KpiData } from "@/types";
import { ArrowLeft, Users, CheckCircle, Clock, AlertTriangle, TrendingUp, Activity } from "lucide-react";
import Link from "next/link";

const statusLabels: Record<string, string> = {
  backlog: "Backlog",
  in_progress: "Em andamento",
  review: "Em revisão",
  done: "Concluído",
};

export default function Dashboard() {
  const [kpis, setKpis] = useState<KpiData | null>(null);

  useEffect(() => {
    fetch("/api/kpis").then((r) => r.json()).then(setKpis);
  }, []);

  if (!kpis) return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-indigo-50 flex items-center justify-center">
      <div className="text-slate-400 text-sm">Carregando...</div>
    </div>
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 to-indigo-50">
      <header className="bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-xs text-slate-400">Indicadores do time</p>
        </div>
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-slate-600 hover:text-indigo-600 border border-slate-200 rounded-lg px-4 py-2 hover:border-indigo-300 transition"
        >
          <ArrowLeft size={16} />
          Voltar ao Kanban
        </Link>
      </header>

      <div className="px-8 py-6 max-w-6xl mx-auto">

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Activity size={16} className="text-indigo-600" />
              </div>
              <span className="text-xs text-slate-500 font-medium">Total</span>
            </div>
            <p className="text-3xl font-bold text-slate-800">{kpis.totalTasks}</p>
            <p className="text-xs text-slate-400 mt-1">tarefas cadastradas</p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                <TrendingUp size={16} className="text-emerald-600" />
              </div>
              <span className="text-xs text-slate-500 font-medium">Conclusão</span>
            </div>
            <p className="text-3xl font-bold text-emerald-600">{kpis.completionRate}%</p>
            <p className="text-xs text-slate-400 mt-1">taxa de entrega</p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle size={16} className="text-red-500" />
              </div>
              <span className="text-xs text-slate-500 font-medium">Atrasadas</span>
            </div>
            <p className="text-3xl font-bold text-red-500">{kpis.overdue}</p>
            <p className="text-xs text-slate-400 mt-1">com prazo vencido</p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock size={16} className="text-blue-500" />
              </div>
              <span className="text-xs text-slate-500 font-medium">WIP</span>
            </div>
            <p className="text-3xl font-bold text-blue-500">{kpis.wip}</p>
            <p className="text-xs text-slate-400 mt-1">em andamento agora</p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                <CheckCircle size={16} className="text-amber-500" />
              </div>
              <span className="text-xs text-slate-500 font-medium">No prazo</span>
            </div>
            <p className="text-3xl font-bold text-amber-500">{kpis.completedOnTime}</p>
            <p className="text-xs text-slate-400 mt-1">concluídas no prazo</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tarefas por membro */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-5">
              <Users size={18} className="text-indigo-500" />
              <h2 className="font-bold text-slate-700">Carga por membro</h2>
            </div>
            <div className="flex flex-col gap-3">
              {kpis.tasksByMember.map(({ member, total, done }) => (
                <div key={member.id}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">
                        {member.avatar}
                      </span>
                      <span className="text-sm text-slate-700">{member.name}</span>
                    </div>
                    <span className="text-xs text-slate-400">{done}/{total} concluídas</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className="bg-indigo-500 h-2 rounded-full transition-all"
                      style={{ width: total > 0 ? `${(done / total) * 100}%` : "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tempo médio por etapa */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-5">
              <Clock size={18} className="text-indigo-500" />
              <h2 className="font-bold text-slate-700">Tempo médio por etapa</h2>
            </div>
            <div className="flex flex-col gap-4">
              {kpis.avgTimeByStatus.map(({ status, avgDays }) => (
                <div key={status} className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">{statusLabels[status]}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-slate-100 rounded-full h-2">
                      <div
                        className="bg-indigo-400 h-2 rounded-full"
                        style={{ width: `${Math.min(avgDays * 10, 100)}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-slate-700 w-16 text-right">
                      {avgDays} {avgDays === 1 ? "dia" : "dias"}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-100">
              <p className="text-xs text-amber-700 font-semibold mb-1">⚠️ Atenção ao WIP</p>
              <p className="text-xs text-amber-600">
                O ideal é no máximo {kpis.tasksByMember.length * 2} tarefas simultâneas para um time de {kpis.tasksByMember.length} pessoas. Hoje: <strong>{kpis.wip}</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}