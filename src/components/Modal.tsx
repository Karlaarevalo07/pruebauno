import { useEffect, useRef } from 'react';


type ModalProps = {
open: boolean;
onClose: () => void;
title?: string;
children: React.ReactNode;
};


export default function Modal({ open, onClose, title, children }: ModalProps) {
const dialogRef = useRef<HTMLDivElement>(null);


useEffect(() => {
function onKey(e: KeyboardEvent) { if (e.key === 'Escape') onClose(); }
document.addEventListener('keydown', onKey);
return () => document.removeEventListener('keydown', onKey);
}, [onClose]);


useEffect(() => {
if (open) {
// foco al primer elemento interactivo
const el = dialogRef.current?.querySelector<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
el?.focus();
}
}, [open]);


if (!open) return null;
return (
<div className="modal-backdrop" onMouseDown={(e)=>{ if (e.target === e.currentTarget) onClose(); }}>
<div ref={dialogRef} className="card w-full max-w-xl" role="dialog" aria-modal="true" aria-label={title || 'Dialogo'}>
<div className="flex items-center justify-between mb-3">
<h3 className="text-lg font-semibold">{title}</h3>
<button className="btn-outline" onClick={onClose} aria-label="Cerrar">✕</button>
</div>
{children}
</div>
</div>
);
}