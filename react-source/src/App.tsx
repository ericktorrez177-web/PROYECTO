import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components/Site';
import { Home, Catalog, Offers, Gallery, Contact } from './pages/Pages';
import { fallbackProducts, Product } from './data';

export default function App(){
 const [products,setProducts]=useState<Product[]>(fallbackProducts);const [lang,setLang]=useState('es');const [theme,setTheme]=useState('dark');const [fontSize,setFontSize]=useState('normal');const [cart,setCart]=useState(0);const [apiStatus,setApiStatus]=useState('Cargando catálogo externo...');
 useEffect(()=>{fetch('https://dummyjson.com/products/category/smartphones?limit=12').then(r=>{if(!r.ok)throw new Error('API no disponible');return r.json()}).then(data=>{const mapped:Product[]=data.products.map((p:any)=>({id:p.id,title:p.title,description:p.description,price:Math.round(p.price*7),thumbnail:p.thumbnail,brand:p.brand,rating:p.rating,category:p.category}));if(mapped.length){setProducts(mapped);setApiStatus('Catálogo actualizado mediante DummyJSON API');}}).catch(()=>setApiStatus('Mostrando catálogo de demostración (API no disponible)'));},[]);
 function add(p:Product){setCart(n=>n+1);window.alert(`${p.title} se agregó a tu lista de interés.`)}
 return <div className={`app theme-${theme} font-${fontSize}`}><Header lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} fontSize={fontSize} setFontSize={setFontSize}/><main><Routes><Route path="/" element={<Home products={products} onAdd={add}/>}/><Route path="/catalog" element={<Catalog products={products} onAdd={add}/>}/><Route path="/offers" element={<Offers products={products} onAdd={add}/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home products={products} onAdd={add}/>}/></Routes></main><div className="api-note"><span className="api-dot"/> {apiStatus} <span className="cart-count">Lista de interés: {cart}</span></div><Footer/></div>
}
