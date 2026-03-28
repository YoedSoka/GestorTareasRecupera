import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { validateTask } from "../utils/validation";

export default function AddTaskPage({ onAdd }) {
    const [inputValue, setInputValue] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();
    const MAX = 120;

    function handleSubmit() {
        const trimmed = inputValue.trim();
        const validationError = validateTask(inputValue);
        if (validationError) {
            setError(validationError);
            return;
        }
        onAdd(trimmed);
        setSuccess(true);
        setInputValue("");
        setError("");
        setTimeout(() => navigate("/"), 900);
    }

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900 mb-1">Nueva Tarea</h1>
                <p className="text-sm text-slate-500">Escribe el nombre de tu tarea y presiona Agregar.</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                {success && <div className="mb-4 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-700 text-sm font-medium">✓ ¡Tarea agregada! Redirigiendo...</div>}

                <Input id="task-input" label="Nombre de la tarea" value={inputValue} onChange={(e) => { setInputValue(e.target.value); setError(""); }} placeholder="Ej: Estudiar React Router..." error={error} maxLength={MAX + 20} onKeyDown={(e) => e.key === "Enter" && handleSubmit()} />

                <div className="flex gap-3 mt-5">
                    <Button variant="primary" onClick={handleSubmit} disabled={success} className="flex-1">+ Agregar tarea</Button>
                    <Link to="/" className="flex-shrink-0"><Button variant="ghost">Cancelar</Button></Link>
                </div>
            </div>
        </div>
    );
}