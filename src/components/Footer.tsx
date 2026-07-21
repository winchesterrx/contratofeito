import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="contato" className="bg-dark-950 pt-20 pb-10 border-t border-dark-800">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <Image src="/logo.png" alt="Contrato Feito Logo" width={300} height={100} className="h-20 w-auto object-contain brightness-0 invert" />
            </Link>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Transformando a maneira como você compra e vende imóveis em Álvares Florence e região. Foco exclusivo, transparência total.
            </p>
            <div className="text-gray-300 font-bold text-sm bg-dark-900 border border-dark-800 inline-block px-4 py-2 rounded-lg">
              CRECI-SP 246817F
            </div>
          </div>

          {/* Links Úteis */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Links Úteis</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="#imoveis" className="text-slate-400 hover:text-brand-400 transition-colors text-sm">Comprar Imóvel</Link></li>
              <li><Link href="#sobre" className="text-slate-400 hover:text-brand-400 transition-colors text-sm">Sobre Nós</Link></li>
              <li><Link href="#avaliacoes" className="text-slate-400 hover:text-brand-400 transition-colors text-sm">Avaliações</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-brand-400 transition-colors text-sm">Política de Privacidade</Link></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contato</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-500 mt-0.5 shrink-0" />
                <span className="text-slate-400 text-sm leading-relaxed">
                  Álvares Florence - SP<br />
                  CEP: 15540-019
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-500 shrink-0" />
                <a href="tel:+5517999999999" className="text-slate-400 hover:text-brand-400 transition-colors text-sm">
                  (17) 99999-9999
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-500 shrink-0" />
                <a href="mailto:contato@contratofeito.com.br" className="text-slate-400 hover:text-brand-400 transition-colors text-sm">
                  contato@contratofeito.com.br
                </a>
              </li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Siga-nos</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-brand-400 hover:bg-brand-600 hover:text-white transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-brand-400 hover:bg-brand-600 hover:text-white transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.81l.5-4h-4.31V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
            </div>
            
            <div className="mt-8">
              <p className="text-slate-400 text-sm mb-3">Inicie seu atendimento</p>
              <a href="#" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-xl font-semibold transition-all">
                Chamar no WhatsApp
              </a>
            </div>
          </div>
          
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Contrato Feito Imobiliária. Todos os direitos reservados.
          </p>
          <p className="text-slate-500 text-sm">
            Desenvolvido com excelência.
          </p>
        </div>

      </div>
    </footer>
  )
}
