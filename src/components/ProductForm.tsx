import { useState } from 'react';
import type { NewProduct } from '../types';

type ProductFormValues = NewProduct;

type Props = {
  initial?: ProductFormValues;
  onSubmit: (values: ProductFormValues) => Promise<void> | void;
  submitLabel?: string;
};

export default function ProductForm({ initial, onSubmit, submitLabel = 'Guardar' }: Props) {
  const [values, setValues] = useState<ProductFormValues>({
    title: initial?.title ?? '',
    price: initial?.price ?? 0,
    description: initial?.description ?? '',
    category: initial?.category ?? 'misc',
    image: initial?.image ?? '',
  });

  const [errors, setErrors] = useState<{ title?: string; price?: string }>({});
  const [loading, setLoading] = useState(false);

  function validate(v: ProductFormValues) {
    const e: { title?: string; price?: string } = {};
    if (!v.title.trim()) e.title = 'El título es requerido.';
    if (Number(v.price) <= 0) e.price = 'El precio debe ser mayor que 0.';
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const e1 = validate(values);
    setErrors(e1);
    if (Object.keys(e1).length) return;
    try {
      setLoading(true);
      await onSubmit({ ...values, price: Number(values.price) });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label" htmlFor="title">Título</label>
        <input id="title" className="input" value={values.title} onChange={(e)=>setValues(v=>({...v, title:e.target.value}))} />
        {errors.title && <p className="error">{errors.title}</p>}
      </div>

      <div>
        <label className="label" htmlFor="price">Precio</label>
        <input id="price" type="number" className="input" value={values.price} onChange={(e)=>setValues(v=>({...v, price:Number(e.target.value)}))} />
        {errors.price && <p className="error">{errors.price}</p>}
      </div>

      <div>
        <label className="label" htmlFor="description">Descripción</label>
        <textarea id="description" className="input" rows={4} value={values.description} onChange={(e)=>setValues(v=>({...v, description:e.target.value}))} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label" htmlFor="category">Categoría</label>
          <input id="category" className="input" value={values.category} onChange={(e)=>setValues(v=>({...v, category:e.target.value}))} />
        </div>
        <div>
          <label className="label" htmlFor="image">URL de imagen</label>
          <input id="image" className="input" value={values.image} onChange={(e)=>setValues(v=>({...v, image:e.target.value}))} />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button className="btn" type="submit" disabled={loading}>{loading ? 'Guardando…' : submitLabel}</button>
      </div>
    </form>
  );
}