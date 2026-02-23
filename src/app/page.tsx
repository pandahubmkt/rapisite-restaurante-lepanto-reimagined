"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShoppingBag, 
  MapPin, 
  Clock, 
  Phone, 
  ChevronRight, 
  Star, 
  Instagram, 
  Facebook,
  Menu as MenuIcon,
  X,
  UtensilsCrossed,
  ChefHat,
  Award,
  ArrowRight
} from "lucide-react";

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "O Restaurante", href: "#sobre" },
    { name: "Experiência", href: "#experiencia" },
    { name: "Cardápio", href: "#cardapio" },
    { name: "Contato", href: "#contato" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className={`w-10 h-10 flex items-center justify-center border-2 ${scrolled ? "border-primary text-primary" : "border-white text-white"} transition-colors duration-500`}>
            <span className="font-serif font-bold text-xl">L</span>
          </div>
          <span className={`font-serif text-xl font-bold tracking-tighter ${scrolled ? "text-dark" : "text-white"} transition-colors duration-500 uppercase`}>
            Lepanto
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`nav-link ${scrolled ? "text-dark/80" : "text-white/90"}`}
            >
              {link.name}
            </a>
          ))}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/55"
            className={`px-6 py-2.5 text-xs font-bold tracking-widest uppercase transition-all duration-300 ${scrolled ? "bg-primary text-white" : "bg-white text-primary"}`}
          >
            Reservar / Pedir
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={scrolled ? "text-dark" : "text-white"} />
          ) : (
            <MenuIcon className={scrolled ? "text-dark" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-dark font-serif text-2xl"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="https://wa.me/55"
                className="btn-premium text-center"
              >
                Pedir Agora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550966841-3ee7adac1661?q=80&w=2070&auto=format&fit=crop" 
          alt="Restaurante Lepanto Atmosphere"
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="section-subtitle !text-white/80">Tradição & Sofisticação</span>
          <h1 className="text-6xl md:text-8xl text-white font-bold leading-tight mb-8">
            A Arte da Alta <br />
            <span className="text-primary-light">Gastronomia.</span>
          </h1>
          <p className="text-xl text-white/70 mb-10 font-light leading-relaxed max-w-lg">
            No Lepanto, cada prato é uma obra-prima. Combinamos ingredientes nobres e técnicas clássicas para criar uma experiência sensorial inesquecível.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-premium flex items-center justify-center gap-3">
              Explorar Cardápio <ChevronRight size={16} />
            </button>
            <button className="px-10 py-5 border border-white/30 text-white font-bold tracking-widest uppercase text-xs hover:bg-white hover:text-dark transition-all duration-500">
              Faça sua Reserva
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Info */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-6 right-6 flex flex-wrap justify-between items-center text-white/60 text-xs tracking-widest uppercase border-t border-white/10 pt-6"
      >
        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-primary-light" />
          Centro Histórico, 123
        </div>
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-primary-light" />
          Ter - Dom: 19:00 — 23:30
        </div>
        <div className="hidden sm:flex items-center gap-6">
          <Instagram size={16} className="hover:text-white cursor-pointer transition-colors" />
          <Facebook size={16} className="hover:text-white cursor-pointer transition-colors" />
        </div>
      </motion.div>
    </section>
  );
};

const ExperienceSection = () => {
  const features = [
    {
      icon: <ChefHat size={32} />,
      title: "Chef de Cuisine",
      desc: "Pratos assinados por mestres da gastronomia contemporânea."
    },
    {
      icon: <Award size={32} />,
      title: "Qualidade Premium",
      desc: "Seleção rigorosa dos melhores ingredientes orgânicos e importados."
    },
    {
      icon: <UtensilsCrossed size={32} />,
      title: "Ambiente Exclusivo",
      desc: "Um refúgio de elegância e conforto para momentos especiais."
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="section-subtitle">Sobre o Lepanto</span>
            <h2 className="section-title">Onde a tradição encontra a modernidade.</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Fundado com o propósito de elevar o padrão gastronômico da cidade, o Restaurante Lepanto nasceu da paixão pela culinária autêntica. Nossa cozinha é um laboratório de sabores onde respeitamos as origens de cada ingrediente.
            </p>
            <p className="text-gray-600 text-lg mb-12 leading-relaxed">
              Seja para um jantar romântico, um almoço de negócios ou a celebração de conquistas, oferecemos o cenário perfeito e o paladar que sua ocasião merece.
            </p>
            
            <div className="grid sm:grid-cols-3 gap-8">
              {features.map((f, i) => (
                <div key={i} className="flex flex-col gap-4">
                  <div className="text-primary">{f.icon}</div>
                  <h4 className="font-bold text-sm uppercase tracking-wider">{f.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" 
                alt="Chef preparing food" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 border-2 border-primary/20 -z-0 hidden md:block"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-cream -z-0 hidden md:block"></div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 bg-primary text-white p-8 z-20 hidden sm:block"
            >
              <div className="text-4xl font-serif font-bold mb-1">15+</div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold">Anos de Excelência</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  const dishes = [
    {
      name: "Filé Mignon ao Poivre",
      price: "R$ 124",
      desc: "Corte nobre grelhado, servido com molho cremoso de pimentas verdes e risoto de parmesão.",
      image: "https://images.unsplash.com/photo-1546241072-48010ad28c2c?q=80&w=1974&auto=format&fit=crop"
    },
    {
      name: "Salmão com Crosta de Ervas",
      price: "R$ 108",
      desc: "Lombo de salmão fresco com crosta de ervas finas, acompanhado de legumes sauté.",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1974&auto=format&fit=crop"
    },
    {
      name: "Risotto de Cogumelos Trufados",
      price: "R$ 96",
      desc: "Arroz arbóreo italiano, mix de cogumelos frescos e finalização com azeite de trufas brancas.",
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Lagosta Thermidor",
      price: "R$ 185",
      desc: "Cauda de lagosta gratinada com molho béchamel, conhaque e queijo gruyère.",
      image: "https://images.unsplash.com/photo-1533682859851-38140356784d?q=80&w=1935&auto=format&fit=crop"
    }
  ];

  return (
    <section id="cardapio" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="section-subtitle">Menu de Assinatura</span>
          <h2 className="section-title">Vitrine de Iguarias</h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
          {dishes.map((dish, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-6 group cursor-pointer"
            >
              <div className="w-full sm:w-40 h-40 overflow-hidden">
                <img 
                  src={dish.image} 
                  alt={dish.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex justify-between items-baseline mb-2 border-b border-dotted border-dark/20 pb-2">
                  <h3 className="font-serif text-2xl group-hover:text-primary transition-colors">{dish.name}</h3>
                  <span className="text-primary font-bold">{dish.price}</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {dish.desc}
                </p>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-dark/40 group-hover:text-primary transition-colors">
                  Pedir Agora <ArrowRight size={12} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <button className="btn-outline-premium">Ver Cardápio Completo</button>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-dark text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 p-20 opacity-5">
        <UtensilsCrossed size={400} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <span className="section-subtitle !text-primary-light">Testemunhos</span>
          <h2 className="section-title !text-white mb-16">A Voz da Experiência</h2>
          
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="flex flex-col items-center"
            >
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-primary-light text-primary-light" />)}
              </div>
              <blockquote className="font-serif text-3xl md:text-4xl italic leading-relaxed mb-10">
                "Uma das melhores experiências gastronômicas que já tive. O cuidado com os detalhes, desde a apresentação até o sabor equilibrado, é simplesmente impecável. O Lepanto é, sem dúvida, o novo padrão de luxo da região."
              </blockquote>
              <cite className="not-italic flex flex-col items-center">
                <span className="font-bold uppercase tracking-[0.2em] text-sm mb-1">Ricardo Albuquerque</span>
                <span className="text-white/40 text-xs uppercase tracking-widest">Crítico Gastronômico</span>
              </cite>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <span className="section-subtitle">Localização & Contato</span>
            <h2 className="section-title">Encontre-nos no coração do sabor.</h2>
            
            <div className="space-y-10 mt-12">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-cream flex items-center justify-center text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-2">Endereço</h4>
                  <p className="text-gray-500 leading-relaxed">
                    Avenida das Especiarias, 1000 - Centro Histórico<br />
                    Lepanto - SP, 01234-567
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-cream flex items-center justify-center text-primary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-2">Horário de Atendimento</h4>
                  <p className="text-gray-500 leading-relaxed">
                    Terça a Quinta: 19:00 — 23:30<br />
                    Sexta e Sábado: 19:00 — 00:30<br />
                    Domingo: 12:00 — 16:00 (Almoço Especial)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-cream flex items-center justify-center text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-2">Reservas & Delivery</h4>
                  <p className="text-gray-500 leading-relaxed mb-4">
                    Entre em contato diretamente pelo nosso canal exclusivo.
                  </p>
                  <a 
                    href="https://wa.me/55" 
                    className="inline-flex items-center gap-3 text-primary font-bold hover:gap-5 transition-all"
                  >
                    WHATSAPP EXCLUSIVO <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-cream p-10 flex flex-col justify-center">
            <h3 className="font-serif text-3xl mb-8">Solicite sua Reserva</h3>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <input type="text" placeholder="NOME COMPLETO" className="w-full bg-white border border-dark/10 p-4 text-xs tracking-widest focus:outline-none focus:border-primary" />
                <input type="email" placeholder="E-MAIL" className="w-full bg-white border border-dark/10 p-4 text-xs tracking-widest focus:outline-none focus:border-primary" />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <input type="text" placeholder="DATA (DD/MM)" className="w-full bg-white border border-dark/10 p-4 text-xs tracking-widest focus:outline-none focus:border-primary" />
                <input type="text" placeholder="Nº DE PESSOAS" className="w-full bg-white border border-dark/10 p-4 text-xs tracking-widest focus:outline-none focus:border-primary" />
              </div>
              <textarea placeholder="OBSERVAÇÕES ESPECIAIS" rows={4} className="w-full bg-white border border-dark/10 p-4 text-xs tracking-widest focus:outline-none focus:border-primary"></textarea>
              <button type="submit" className="btn-premium w-full">Confirmar Solicitação</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ExperienceSection />
        <MenuSection />
        <Testimonials />
        <ContactSection />
        
        {/* Floating Delivery CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed bottom-8 right-8 z-40"
        >
          <a 
            href="https://wa.me/55" 
            className="w-16 h-16 bg-primary text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
          >
            <ShoppingBag size={24} />
          </a>
        </motion.div>
      </main>

      <footer className="bg-cream border-t border-dark/5 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center border border-primary text-primary">
                <span className="font-serif font-bold">L</span>
              </div>
              <span className="font-serif text-lg font-bold tracking-tighter uppercase">
                Lepanto
              </span>
            </div>

            <div className="flex gap-10">
              <a href="#" className="text-[10px] font-bold tracking-[0.2em] uppercase hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="text-[10px] font-bold tracking-[0.2em] uppercase hover:text-primary transition-colors">Facebook</a>
              <a href="#" className="text-[10px] font-bold tracking-[0.2em] uppercase hover:text-primary transition-colors">TripAdvisor</a>
            </div>

            <div className="text-[10px] text-gray-400 font-bold tracking-[0.2em] uppercase">
              © 2026 Restaurante Lepanto. Excellence in Gastronomy.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
