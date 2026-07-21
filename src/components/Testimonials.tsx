'use client'

import React, { useState, useEffect } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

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
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const nextReview = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % MOCK_REVIEWS.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const prevReview = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + MOCK_REVIEWS.length) % MOCK_REVIEWS.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  useEffect(() => {
    const timer = setInterval(nextReview, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="avaliacoes" className="py-24 bg-dark-900 relative overflow-hidden flex items-center justify-center min-h-[600px]">
      
      {/* Premium Abstract Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-600/10 rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gold-500/5 rounded-full mix-blend-screen filter blur-[120px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent opacity-20"></div>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent opacity-10"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-600 font-bold tracking-widest text-sm uppercase mb-3">Depoimentos</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white leading-tight uppercase tracking-tight">O que dizem sobre nós</h3>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Carousel Container */}
          <div className="relative h-[350px] md:h-[250px] flex items-center justify-center">
            {MOCK_REVIEWS.map((review, index) => {
              const isActive = index === currentIndex
              return (
                <div 
                  key={review.id}
                  className={`absolute w-full transition-all duration-700 ease-in-out
                    ${isActive ? 'opacity-100 translate-y-0 scale-100 z-20' : 'opacity-0 translate-y-12 scale-95 z-0 pointer-events-none'}
                  `}
                >
                  <div className="bg-dark-800/60 backdrop-blur-xl border border-dark-700/50 rounded-3xl p-8 md:p-12 shadow-2xl relative text-center flex flex-col items-center">
                    
                    <Quote className="text-brand-600 opacity-20 absolute top-8 left-8 w-16 h-16" />
                    <Quote className="text-brand-600 opacity-20 absolute bottom-8 right-8 w-16 h-16 rotate-180" />

                    <div className="flex gap-1 mb-6">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={24} className="fill-gold-500 text-gold-500 drop-shadow-md" />
                      ))}
                    </div>
                    
                    <p className="text-white text-xl md:text-2xl mb-8 leading-relaxed font-light max-w-2xl">
                      "{review.content}"
                    </p>
                    
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-xl shadow-lg border-2 border-dark-800">
                        {review.clientName.charAt(0)}
                      </div>
                      <div className="text-center">
                        <h4 className="text-white font-bold text-lg">{review.clientName}</h4>
                        <span className="text-brand-400 text-sm font-medium tracking-wide uppercase">Cliente Real</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button 
              onClick={prevReview}
              className="w-12 h-12 rounded-full border border-dark-700 bg-dark-800/50 flex items-center justify-center text-white hover:bg-brand-600 hover:border-brand-600 transition-colors shadow-lg group"
            >
              <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
            </button>
            
            <div className="flex gap-2">
              {MOCK_REVIEWS.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => {
                    setIsAnimating(true)
                    setCurrentIndex(idx)
                    setTimeout(() => setIsAnimating(false), 500)
                  }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-brand-600' : 'bg-dark-700 hover:bg-dark-600'}`}
                  aria-label={`Ir para o depoimento ${idx + 1}`}
                />
              ))}
            </div>

            <button 
              onClick={nextReview}
              className="w-12 h-12 rounded-full border border-dark-700 bg-dark-800/50 flex items-center justify-center text-white hover:bg-brand-600 hover:border-brand-600 transition-colors shadow-lg group"
            >
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}
