import { Link, Route, Routes, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import NewProduct from './pages/NewProduct';


export default function App() {
return (
<div className="min-h-screen bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
<header className="sticky top-0 z-10 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur">
<div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
<Link to="/" className="font-bold text-lg">Products SPA</Link>
<nav className="flex gap-3">
<NavLink to="/" className={({isActive})=>`btn-outline ${isActive ? 'bg-zinc-100 dark:bg-zinc-800' : ''}`}>Inicio</NavLink>
<NavLink to="/nuevo" className={({isActive})=>`btn ${isActive ? '' : ''}`}>Añadir</NavLink>
</nav>
</div>
</header>


<main className="mx-auto max-w-6xl px-4 py-6">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/nuevo" element={<NewProduct />} />
</Routes>
</main>
</div>
);
}