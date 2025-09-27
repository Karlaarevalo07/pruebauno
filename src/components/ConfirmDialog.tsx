import Modal from './Modal';


type Props = {
open: boolean;
title?: string;
message?: string;
confirmText?: string;
cancelText?: string;
onConfirm: () => void;
onCancel: () => void;
loading?: boolean;
};


export default function ConfirmDialog({ open, title = 'Confirmar', message = '¿Seguro?', confirmText = 'Eliminar', cancelText = 'Cancelar', onConfirm, onCancel, loading }: Props) {
return (
<Modal open={open} onClose={onCancel} title={title}>
<p className="mb-4 text-sm text-zinc-600 dark:text-zinc-300">{message}</p>
<div className="flex justify-end gap-3">
<button className="btn-outline" onClick={onCancel} disabled={loading}> {cancelText} </button>
<button className="btn bg-red-600 hover:bg-red-700" onClick={onConfirm} disabled={loading}>
{loading ? 'Eliminando…' : confirmText}
</button>
</div>
</Modal>
);
}