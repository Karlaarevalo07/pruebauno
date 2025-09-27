import { useMemo, useState } from 'react';
import type { Product } from '../types';

type Props = {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  pageSize?: number;
};

export default function ProductTable({ products, onEdit, onDelete, pageSize = 10 }: Props) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? products.filter(p => p.title.toLowerCase().includes(q)) : products;
  }, [products, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize);

  function goto(n: number) {
    setPage(Math.min(Math.max(1, n), totalPages));
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <input
          className="input max-w-md"
          placeholder="Buscar por título…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
        />
        <p className="text-sm text-zinc-500">{filtered.length} resultado(s)</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-zinc-200 dark:border-zinc-800">
              <th className="py-2 pr-2">ID</th>
                <th className="py-2 pr-2">Imagen</th>
              <th className="py-2 pr-2">Título</th>
              <th className="py-2 pr-2">Precio</th>
              <th className="py-2 pr-2 w-0">Acciones</th>
            </tr>
          </thead>
          <tbody>
              {pageItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-4 text-center text-zinc-500">
                    No hay productos para mostrar.
                  </td>
                </tr>
              ) : (
                pageItems.map(p => (
                  <tr key={p.id} className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="py-2 pr-2">{p.id}</td>
                    <td className="py-2 pr-2">
                      <img
                        src={p.image}
                        alt={p.title}
                        style={{ width: 48, height: 48, objectFit: 'contain', borderRadius: 4 }}
                      />
                    </td>
                    <td className="py-2 pr-2">{p.title}</td>
                    <td className="py-2 pr-2">${p.price.toFixed(2)}</td>
                    <td className="py-2 pr-2">
                      <div className="flex gap-2 justify-end">
                        <button className="btn-outline" onClick={() => onEdit(p)}>Editar</button>
                        <button className="btn bg-red-600 hover:bg-red-700" onClick={() => onDelete(p)}>Eliminar</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <button className="btn-outline" onClick={() => goto(page - 1)} disabled={page === 1}>Anterior</button>
        <span className="text-sm">Página {page} / {totalPages}</span>
        <button className="btn-outline" onClick={() => goto(page + 1)} disabled={page === totalPages}>Siguiente</button>
      </div>
    </div>
  );
}