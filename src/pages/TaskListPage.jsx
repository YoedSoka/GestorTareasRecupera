import React, { useState } from "react";
import { Link } from "react-router-dom";
import TaskCard from "../components/TaskCard";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";

export default function TaskListPage({ tasks, onToggle, onDelete }) {
    const [filter, setFilter] = useState("all");

    const filtered = tasks.filter((t) => {
        if (filter === "pending") return !t.completed;
        if (filter === "completed") return t.completed;
        return true;
    });

    const pendingCount = tasks.filter((t) => !t.completed).length;
    const completedCount = tasks.filter((t) => t.completed).length;

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900 mb-1">Mis Tareas</h1>
                <p className="text-sm text-slate-500">
                    {tasks.length === 0 ? "Aún no tienes tareas registradas." : `${pendingCount} pendiente(s) · ${completedCount} completada(s)`}
                </p>
            </div>

            {tasks.length > 0 && (
                <div className="grid grid-cols-3 gap-3 mb-6">
                    {[
                        { label: "Total", value: tasks.length, color: "bg-violet-50 text-violet-700 border-violet-200" },
                        { label: "Pendientes", value: pendingCount, color: "bg-amber-50 text-amber-700 border-amber-200" },
                        { label: "Completadas", value: completedCount, color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
                    ].map((stat) => (
                        <div key={stat.label} className={`rounded-xl border p-3 text-center ${stat.color}`}>
                            <p className="text-2xl font-bold">{stat.value}</p>
                            <p className="text-xs font-medium mt-0.5">{stat.label}</p>
                        </div>
                    ))}
                </div>
            )}

            {tasks.length > 0 && (
                <div className="flex gap-2 mb-4">
                    {["all", "pending", "completed"].map((f) => (
                        <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${filter === f ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                            {{ all: "Todas", pending: "Pendientes", completed: "Completadas" }[f]}
                        </button>
                    ))}
                </div>
            )}

            {tasks.length === 0 ? (
                <EmptyState icon="🗒️" title="No hay ninguna tarea agendada" description="Agrega tu primera tarea!!." action={<Link to="/agregar"><Button variant="primary">+ Agregar primera tarea</Button></Link>} />
            ) : filtered.length === 0 ? (
                <EmptyState icon="🔍" title="Sin resultados" description="No tienes tareas en este filtro." action={<Button variant="ghost" onClick={() => setFilter("all")}>Ver todas</Button>} />
            ) : (
                <div className="flex flex-col gap-2">
                    {filtered.map((task) => <TaskCard key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />)}
                </div>
            )}
        </div>
    );
}