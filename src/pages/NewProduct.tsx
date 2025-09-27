import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { createProduct } from '../api/products';
import type { NewProduct } from '../types';

export default function NewProduct() {
  const nav = useNavigate();

  async function onSubmit(values: NewProduct) {
    try {
      await createProduct(values);
      nav('/', { replace: true });
    } catch (e) {
      alert('Error al crear el producto.');
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Nuevo producto</h1>
      <div className="card">
        <ProductForm onSubmit={onSubmit} submitLabel="Crear" />
      </div>
    </div>
  );
}