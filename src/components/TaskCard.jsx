import React from "react";
import Button from "./ui/Button";
import Badge from "./ui/Badge";

export default function TaskCard({ task, onToggle, onDelete }) {
    return (
        <div className={`flex items-start gap-3 p-4 rounded-xl border transition-all duration-200 ${task.completed ? "bg-slate-50 border-slate-200 opacity-75" : "bg-white border-slate-200 hover:border-violet-300 hover:shadow-sm"}`}>
            <button onClick={() => onToggle(task.id)} title={task.completed ? "Marcar como pendiente" : "Marcar como completada"} className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 ${task.completed ? "bg-emerald-500 border-emerald-500 focus:ring-emerald-400" : "border-slate-300 hover:border-violet-400 focus:ring-violet-400"}`}>
                {task.completed && (
                    <svg className="w-full h-full p-0.5 text-white" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                )}
            </button>

            <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium break-words ${task.completed ? "line-through text-slate-400" : "text-slate-800"}`}>{task.text}</p>
                <div className="flex items-center gap-2 mt-2">
                    <Badge completed={task.completed} />
                    <span className="text-xs text-slate-400">{task.createdAt}</span>
                </div>
            </div>

            <Button variant="ghost" onClick={() => onDelete(task.id)} className="flex-shrink-0 !px-2 !py-1 text-rose-400 hover:text-rose-600 hover:!bg-rose-50 border-rose-200 hover:border-rose-300" title="Eliminar tarea">
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                    <path d="M3 4h10M6 4V3h4v1M5 4l.5 9h5l.5-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
            </Button>
        </div>
    );
}