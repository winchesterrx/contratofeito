import React from 'react'
import { Star } from 'lucide-react'

const MOCK_REVIEWS = [
  {
    id: 1,
    clientName: 'João Silva',
    content: 'Atendimento excelente! Encontraram a chácara perfeita para minha família em tempo recorde. Muito satisfeito com a transparência.',
    rating: 5,
  },
  {
    id: 2,
    clientName: 'Maria Fernanda',
    content: 'Vendi minha casa com a Contrato Feito e foi a melhor escolha. Eles cuidaram de tudo, desde as fotos até a documentação final.',
    rating: 5,
  },
  {
    id: 3,
    clientName: 'Carlos e Ana',
    content: 'Profissionalismo do começo ao fim. Recomendamos de olhos fechados para quem busca investir em imóveis na região.',
    rating: 5,
  }
]

export default function Testimonials() {
  return (
    <section id="avaliacoes" className="py-24 bg-dark-900 relative overflow-hidden">
      
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] rounded-full bg-brand-900/10 blur-3xl"></div>
        <div className="absolute -bottom-1/2 -left-1/4 w-[800px] h-[800px] rounded-full bg-dark-800/40 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-600 font-bold tracking-widest text-sm uppercase mb-3">Depoimentos</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white leading-tight uppercase tracking-tight">O que dizem sobre nós</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_REVIEWS.map((review) => (
            <div key={review.id} className="bg-dark-800/50 backdrop-blur-lg border border-dark-700 rounded-xl p-8 relative hover:bg-dark-800 transition-colors group shadow-lg">
              <div className="text-brand-600 opacity-20 absolute top-6 right-6 font-serif text-8xl leading-none group-hover:text-gold-500 group-hover:opacity-30 transition-colors">"</div>
              
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-gold-500 text-gold-500" />
                ))}
              </div>
              
              <p className="text-gray-300 text-lg mb-8 relative z-10 leading-relaxed font-light">
                {review.content}
              </p>
              
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center text-white font-bold text-lg">
                  {review.clientName.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{review.clientName}</h4>
                  <span className="text-gray-400 text-sm">Cliente</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA to leave review - just visual for now */}
        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-md font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg">
            Deixe sua Avaliação
          </button>
        </div>

      </div>
    </section>
  )
}
