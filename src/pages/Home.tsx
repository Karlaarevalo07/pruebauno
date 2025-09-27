// src/pages/Home.tsx
import { useEffect, useReducer, useState } from 'react';
import ProductTable from '../components/ProductTable';
import ProductForm from '../components/ProductForm';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import { getProducts, updateProduct, deleteProduct } from '../api/products';
import type { Product, NewProduct } from '../types';

type State = {
  items: Product[];
  loading: boolean;
  error: string | null;
};

type Action =
  | { type: 'LOAD_START' }
  | { type: 'LOAD_SUCCESS'; payload: Product[] }
  | { type: 'LOAD_ERROR'; payload: string }
  | { type: 'UPDATE_OPTIMISTIC'; payload: Product }
  | { type: 'DELETE_OPTIMISTIC'; payload: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'LOAD_START':
      return { ...state, loading: true, error: null };
    case 'LOAD_SUCCESS':
      return { ...state, loading: false, items: action.payload };
    case 'LOAD_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'UPDATE_OPTIMISTIC':
      return {
        ...state,
        items: state.items.map((p) => (p.id === action.payload.id ? action.payload : p)),
      };
    case 'DELETE_OPTIMISTIC':
      return { ...state, items: state.items.filter((p) => p.id !== action.payload) };
    default:
      return state;
  }
}

export default function Home() {
  const [state, dispatch] = useReducer(reducer, { items: [], loading: true, error: null });
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    dispatch({ type: 'LOAD_START' });
    getProducts()
      .then((items: Product[]) => dispatch({ type: 'LOAD_SUCCESS', payload: items }))
      .catch((e: unknown) =>
        dispatch({ type: 'LOAD_ERROR', payload: e instanceof Error ? e.message : String(e) })
      );
  }, []);

  async function onEditSubmit(values: NewProduct) {
    if (!editing) return;
    setSaving(true);
    setEditError(null);
    try {
      const updated = await updateProduct(editing.id, values);
      dispatch({ type: 'UPDATE_OPTIMISTIC', payload: updated });
      setEditing(null);
    } catch (e) {
      setEditError('Error al actualizar el producto.');
    } finally {
      setSaving(false);
    }
  }

  async function onConfirmDelete() {
    if (!deleting) return;
    setRemoving(true);
    setDeleteError(null);
    const id = deleting.id;

    // Optimistic UI
    dispatch({ type: 'DELETE_OPTIMISTIC', payload: id });
    try {
      await deleteProduct(id);
      setDeleting(null);
    } catch (e) {
      setDeleteError('Error al eliminar el producto.');
    } finally {
      setRemoving(false);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Listado de productos</h1>

      {state.loading && <div className="card">Cargando productos…</div>}
      {state.error && <div className="card text-red-600">{state.error}</div>}

      {!state.loading && !state.error && (
        <div className="card">
          <ProductTable products={state.items} onEdit={setEditing} onDelete={setDeleting} />
        </div>
      )}

      {/* Editar */}
      <Modal open={!!editing} onClose={() => setEditing(null)} title={`Editar producto #${editing?.id}`}>
        {editing && (
          <>
            <ProductForm
              initial={editing}
              onSubmit={onEditSubmit}
              submitLabel={saving ? 'Guardando…' : 'Guardar cambios'}
            />
            {editError && <div className="text-red-600 mt-2">{editError}</div>}
          </>
        )}
      </Modal>

      {/* Eliminar */}
      <ConfirmDialog
        open={!!deleting}
        title="Eliminar producto"
        message={
          deleteError
            ? `¿Eliminar el producto "${deleting?.title}"? Esta acción no se puede deshacer.\n\n${deleteError}`
            : `¿Eliminar el producto "${deleting?.title}"? Esta acción no se puede deshacer.`
        }
        onConfirm={onConfirmDelete}
        onCancel={() => setDeleting(null)}
        loading={removing}
      />
    </div>
  );
}
