import React from 'react'
import { MapPin, Bed, Bath, Square } from 'lucide-react'

// Simulando dados que viriam do Prisma
const MOCK_PROPERTIES = [
  {
    id: 1,
    title: 'Sítio Santa Rita - Oportunidade',
    type: 'RURAL',
    city: 'Álvares Florence',
    price: 850000,
    bedrooms: 3,
    bathrooms: 2,
    area: 24000,
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2064&auto=format&fit=crop',
    isFeatured: true
  },
  {
    id: 2,
    title: 'Casa Moderna no Centro',
    type: 'URBANO',
    city: 'Álvares Florence',
    price: 420000,
    bedrooms: 4,
    bathrooms: 3,
    area: 250,
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop',
    isFeatured: false
  },
  {
    id: 3,
    title: 'Fazenda Produtiva Rio Grande',
    type: 'RURAL',
    city: 'Votuporanga',
    price: 3200000,
    bedrooms: 5,
    bathrooms: 4,
    area: 150000,
    imageUrl: 'https://images.unsplash.com/photo-1590130983656-7ef2662cde2a?q=80&w=2070&auto=format&fit=crop',
    isFeatured: true
  },
  {
    id: 4,
    title: 'Terreno Comercial em Avenida',
    type: 'URBANO',
    city: 'Álvares Florence',
    price: 180000,
    bedrooms: 0,
    bathrooms: 0,
    area: 450,
    imageUrl: 'https://images.unsplash.com/photo-1510313028292-6f29fb4f9715?q=80&w=2070&auto=format&fit=crop',
    isFeatured: false
  }
]

export default function PropertySection() {
  return (
    <section id="imoveis" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8 mt-12 md:mt-24">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-brand-600 font-bold tracking-widest text-sm uppercase mb-3 border-l-4 border-brand-600 pl-3">Nosso Portfólio</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-dark-900 leading-tight uppercase tracking-tight">Imóveis em Destaque</h3>
          </div>
          
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <button className="px-6 py-2 bg-brand-600 text-white rounded-md font-bold uppercase text-sm shadow-md">Todos</button>
            <button className="px-6 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-md font-bold uppercase text-sm transition-colors">Venda</button>
            <button className="px-6 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-md font-bold uppercase text-sm transition-colors">Locação</button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_PROPERTIES.map((property) => (
            <div key={property.id} className="bg-white rounded-xl overflow-hidden shadow-lg border border-slate-200 group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col">
              
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={property.imageUrl} 
                  alt={property.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className={`px-3 py-1 rounded-md text-xs font-bold uppercase shadow-md ${property.type === 'RURAL' ? 'bg-dark-800 text-white' : 'bg-brand-600 text-white'}`}>
                    {property.type}
                  </span>
                  {property.isFeatured && (
                    <span className="px-3 py-1 rounded-md bg-gold-500 text-dark-950 text-xs font-bold uppercase shadow-md">
                      Destaque
                    </span>
                  )}
                </div>
                <div className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-md shadow-lg border-b-4 border-brand-600">
                  <span className="text-dark-900 font-bold text-lg">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(property.price)}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-1 text-slate-500 text-sm font-bold uppercase tracking-wider mb-3">
                  <MapPin size={16} className="text-brand-600" />
                  {property.city}
                </div>
                <h4 className="text-xl font-bold text-dark-900 mb-4 line-clamp-2">{property.title}</h4>
                
                <div className="mt-auto pt-4 border-t border-slate-200 grid grid-cols-3 gap-4">
                  {property.bedrooms > 0 && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <Bed size={18} className="text-slate-400" />
                      <span className="text-sm font-bold">{property.bedrooms}</span>
                    </div>
                  )}
                  {property.bathrooms > 0 && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <Bath size={18} className="text-slate-400" />
                      <span className="text-sm font-bold">{property.bathrooms}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-slate-600">
                    <Square size={18} className="text-slate-400" />
                    <span className="text-sm font-bold">
                      {property.area} {property.type === 'RURAL' ? 'm²' : 'm²'}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-brand-600 text-white rounded-md font-bold uppercase tracking-wider hover:bg-brand-700 transition-colors shadow-md hover:shadow-lg">
            Ver todos os imóveis
          </button>
        </div>

      </div>
    </section>
  )
}
