import type { NewProduct, Product } from '../types';



const BASE = 'https://fakestoreapi.com'; // <— antes tenías http



async function handle<T>(res: Response): Promise<T> {
if (!res.ok) {
const msg = await res.text();
throw new Error(msg || `HTTP ${res.status}`);
}
return res.json();
}


export async function getProducts(): Promise<Product[]> {
const res = await fetch(`${BASE}/products`);
return handle<Product[]>(res);
}


export async function createProduct(data: NewProduct): Promise<Product> {
const res = await fetch(`${BASE}/products`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(data),
});
return handle<Product>(res);
}


export async function updateProduct(id: number, data: Partial<NewProduct>): Promise<Product> {
const res = await fetch(`${BASE}/products/${id}`, {
method: 'PUT', // o PATCH
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(data),
});
return handle<Product>(res);
}


export async function deleteProduct(id: number): Promise<{ status: string } | Product> {
const res = await fetch(`${BASE}/products/${id}`, { method: 'DELETE' });
return handle(res);
}