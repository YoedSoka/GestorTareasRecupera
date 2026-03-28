import React from "react";
import { Link } from "react-router-dom";
import Button from "./ui/Button";

export default function Navbar({ totalTasks }) {
    return (
        <nav className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-200">
            <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 font-bold text-violet-700 text-lg hover:text-violet-900 transition-colors">
                    <span className="text-2xl"></span> Gestor De Tareas
                </Link>
                <div className="flex items-center gap-2">
                    <Link to="/">
                        <Button variant="ghost" className="!text-xs">
                            Lista {totalTasks > 0 && <span className="ml-1 bg-violet-100 text-violet-700 text-xs font-bold px-1.5 py-0.5 rounded-full">{totalTasks}</span>}
                        </Button>
                    </Link>
                    <Link to="/agregar">
                        <Button variant="primary" className="!text-xs">+ Agregar Tarea</Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}