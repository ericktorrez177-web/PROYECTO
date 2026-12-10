export type Product = { id: number; title: string; description: string; price: number; thumbnail: string; brand?: string; rating?: number; category?: string };
export const fallbackProducts: Product[] = [
 {id:1,title:'Nova X Pro 256 GB',description:'Pantalla AMOLED, cámara de alta resolución y batería de larga duración.',price:3899,thumbnail:'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700',brand:'NEXORA',rating:4.8},
 {id:2,title:'Galaxy S Series 128 GB',description:'Rendimiento fluido, diseño elegante y fotografía avanzada.',price:3299,thumbnail:'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=700',brand:'Samsung',rating:4.7},
 {id:3,title:'iPhone Pro 256 GB',description:'Potencia, seguridad y un sistema de cámaras profesional.',price:7499,thumbnail:'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=700',brand:'Apple',rating:4.9},
 {id:4,title:'Redmi Note 13 256 GB',description:'Gran pantalla, excelente autonomía y gran relación calidad-precio.',price:1799,thumbnail:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700',brand:'Xiaomi',rating:4.6},
 {id:5,title:'Moto Edge 128 GB',description:'Experiencia rápida, pantalla envolvente y carga eficiente.',price:2199,thumbnail:'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700',brand:'Motorola',rating:4.5},
 {id:6,title:'Auriculares inalámbricos',description:'Sonido envolvente, estuche compacto y conexión Bluetooth.',price:299,thumbnail:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700',brand:'NEXORA',rating:4.4}
];
