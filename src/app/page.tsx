import Link from "next/link";
import { FaWhatsapp, FaMapMarkerAlt, FaClock, FaPhone, FaUtensils, FaLeaf, FaStar, FaMotorcycle } from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo placeholder - equipe vai adicionar */}
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Restaurante Lepanto</h1>
              <p className="text-xs text-gray-500">Alimentando com qualidade</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#sobre" className="text-gray-600 hover:text-red-600 font-medium">Sobre</a>
            <a href="#cardapio" className="text-gray-600 hover:text-red-600 font-medium">Cardápio</a>
            <a href="#depoimentos" className="text-gray-600 hover:text-red-600 font-medium">Depoimentos</a>
            <a href="#contato" className="text-gray-600 hover:text-red-600 font-medium">Contato</a>
          </nav>

          <a 
            href="https://wa.me/55" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center gap-2"
          >
            <FaWhatsapp /> Pedir Agora
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-red-50 to-white py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-10 left-10 w-32 h-32 bg-red-300 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-48 h-48 bg-red-200 rounded-full blur-3xl"></div>
          </div>
          
          <div className="max-w-6xl mx-auto px-4 relative">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <FaMotorcycle /> Delivery disponível
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Sabores Autênticos, <span className="text-red-600">Tradição e Qualidade</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Experimente a melhor gastronomia da região. 
                Ingredientes frescos, receitas tradicionais e atendimento de excelência.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#cardapio" className="btn-primary text-lg px-8 py-4">
                  Ver Cardápio
                </a>
                <a 
                  href="https://wa.me/55" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-secondary text-lg px-8 py-4 flex items-center justify-center gap-2"
                >
                  <FaWhatsapp /> Pedir no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Sobre Nós */}
        <section id="sobre" className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Tradição Culinária com <span className="text-red-600">Qualidade</span>
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  No Restaurante Lepanto, acreditamos que boa comida é uma forma de amor. 
                  Desde nossa fundação, nos comprometemos a oferecer pratos preparados com 
                  ingredientes frescos e selecionados, mantendo o saborcaseiro que nossos 
                  clientes amam.
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Nossa equipe de chefs experientes combina técnicas tradicionais com 
                  criatividade, criando refeições inesquecíveis para toda a família.
                </p>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4">
                    <FaUtensils className="text-3xl text-red-600 mx-auto mb-2" />
                    <span className="text-sm font-medium text-gray-700">Pratos Artesanais</span>
                  </div>
                  <div className="text-center p-4">
                    <FaLeaf className="text-3xl text-red-600 mx-auto mb-2" />
                    <span className="text-sm font-medium text-gray-700">Ingredientes Frescos</span>
                  </div>
                  <div className="text-center p-4">
                    <FaStar className="text-3xl text-red-600 mx-auto mb-2" />
                    <span className="text-sm font-medium text-gray-700">Qualidade Premier</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-red-100 rounded-2xl h-96 flex items-center justify-center">
                <div className="text-center text-red-800">
                  <FaUtensils className="text-6xl mx-auto mb-4 opacity50" />
                  <p className="text-lg font-medium">Imagem do Restaurante</p>
                  <p className="text-sm opacity-70">Adicionar foto real</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cardápio / Produtos em Destaque */}
        <section id="cardapio" className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Nosso <span className="text-red-600">Cardápio</span>
              </h2>
              <p className="text-gray-600 text-lg">
                Pratos preparados com carinho para você aproveitar
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Prato 1 */}
              <div className="card">
                <div className="h-48 bg-red-100 flex items-center justify-center">
                  <FaUtensils className="text-5xl text-red-400" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Prato Principal</h3>
                  <p className="text-gray-600 mb-4">Descrição do prato principal com ingredientes selecionados.</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-red-600">R$ 00,00</span>
                    <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                      Pedir
                    </button>
                  </div>
                </div>
              </div>

              {/* Prato 2 */}
              <div className="card">
                <div className="h-48 bg-red-100 flex items-center justify-center">
                  <FaUtensils className="text-5xl text-red-400" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Prato Especial</h3>
                  <p className="text-gray-600 mb-4">Especialidade da casa com receita exclusiva.</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-red-600">R$ 00,00</span>
                    <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                      Pedir
                    </button>
                  </div>
                </div>
              </div>

              {/* Prato 3 */}
              <div className="card">
                <div className="h-48 bg-red-100 flex items-center justify-center">
                  <FaUtensils className="text-5xl text-red-400" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Opção Leviana</h3>
                  <p className="text-gray-600 mb-4">Para quem busca leveza sem abrir mão do sabor.</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-red-600">R$ 00,00</span>
                    <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                      Pedir
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-8">
              <a 
                href="https://wa.me/55" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-secondary text-lg px-8 py-4 inline-block"
              >
                Ver Cardápio Completo no WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section id="depoimentos" className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                O que dizem nossos <span className="text-red-600">Clientes</span>
              </h2>
              <p className="text-gray-600 text-lg">
                A satisfação dos nossos clientes é nossa maior recompensa
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex gap-1 mb-4">
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Melhor restaurante da região! Comida deliciosa e atendimento excelente."
                </p>
                <p className="font-medium text-gray-900">- Maria Silva</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex gap-1 mb-4">
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Sempre peço pelo delivery e chega quentinho. Recomendo muito!"
                </p>
                <p className="font-medium text-gray-900">- João Santos</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex gap-1 mb-4">
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "Ambiente agradável e pratos muito bem preparados. Voltarei com certeza!"
                </p>
                <p className="font-medium text-gray-900">- Ana Oliveira</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="py-16 bg-red-600">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Entre em Contato
              </h2>
              <p className="text-red-100 text-lg">
                Estamos prontos para atender você
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-6 text-center">
                <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaMapMarkerAlt className="text-2xl text-red-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Endereço</h3>
                <p className="text-gray-600">Rua exemplo, 123<br />Cidade - Estado</p>
              </div>

              <div className="bg-white rounded-xl p-6 text-center">
                <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaClock className="text-2xl text-red-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Horário</h3>
                <p className="text-gray-600">Seg a Sáb: 11h às 22h<br />Dom: 11h às 21h</p>
              </div>

              <div className="bg-white rounded-xl p-6 text-center">
                <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaPhone className="text-2xl text-red-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Telefone</h3>
                <p className="text-gray-600">(00) 00000-0000<br />restaurantelepanto@email.com</p>
              </div>
            </div>

            <div className="text-center mt-12">
              <a 
                href="https://wa.me/55" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
              >
                <FaWhatsapp /> Fazer Pedido pelo WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-20 bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Pronto para saborear o melhor?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Faça seu pedido agora e experimente!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://wa.me/55" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary text-lg px-8 py-4"
              >
                <FaWhatsapp className="inline mr-2" /> Pedir Agora
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">L</span>
              </div>
              <span className="text-white font-medium">Restaurante Lepanto</span>
            </div>
            
            <div className="text-gray-400 text-sm">
              © 2026 Restaurante Lepanto. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
