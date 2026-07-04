import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Star, Flame, Clock, Truck, Award, Heart, X, Plus, Minus } from 'lucide-react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('smash');
  const [scrolled, setScrolled] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (product: any) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1
      }]);
    }

    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  const removeFromCart = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const products = {
    smash: [
      {
        id: 1,
        name: 'Resenha',
        price: 25.90,
        image: '/manus-storage/burger-smash-resenha_59f55a4c.png',
        badge: 'Mais Pedido',
        badgeColor: 'gold',
        description: 'Blend Smash 100g, cheddar, alface, tomate, cebola caramelizada, molho especial',
        rating: 4.9,
        reviews: 847
      },
      {
        id: 2,
        name: 'Baratino',
        price: 22.90,
        image: '/manus-storage/burger-smash-resenha_59f55a4c.png',
        description: 'Blend Smash 100g, muçarela, alface, tomate, maionese artesanal',
        rating: 4.7,
        reviews: 623
      },
      {
        id: 3,
        name: 'Lá Ele',
        price: 28.90,
        image: '/manus-storage/burger-smash-resenha_59f55a4c.png',
        badge: 'Hot',
        badgeColor: 'red',
        description: 'Blend Smash 100g, cheddar, calabresa, ovo, maionese, alface, tomate',
        rating: 4.8,
        reviews: 512
      }
    ],
    premium: [
      {
        id: 4,
        name: 'Tô de Rango',
        price: 33.90,
        image: '/manus-storage/burger-premium-rango_76b3168c.png',
        description: 'Blend 180g, cheddar, cebola caramelizada, molho especial',
        rating: 4.9,
        reviews: 734
      },
      {
        id: 5,
        name: 'Tô na Larica',
        price: 31.90,
        image: '/manus-storage/burger-bacon-larica_ec0398b4.png',
        badge: 'Muito Bacon',
        badgeColor: 'gold',
        description: 'Blend Smash, duplo cheddar, dobro bacon, molho especial',
        rating: 4.8,
        reviews: 456
      }
    ],
    combos: [
      {
        id: 6,
        name: 'Combo Resenha',
        price: 39.90,
        image: '/manus-storage/burger-combo-meal_d39c699e.png',
        badge: 'Economize R$8',
        badgeColor: 'gold',
        description: 'Burger Resenha + Batata Média + Refrigerante 500ml',
        rating: 4.9,
        reviews: 1203
      },
      {
        id: 7,
        name: 'Combo Premium',
        price: 49.90,
        image: '/manus-storage/burger-combo-meal_d39c699e.png',
        badge: 'Mais Popular',
        badgeColor: 'gold',
        description: 'Burger Premium + Batata Grande + Bebida 1L + Sobremesa',
        rating: 4.9,
        reviews: 892
      }
    ]
  };

  const currentProducts = products[activeCategory as keyof typeof products];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Notification Toast */}
      {showNotification && (
        <div className="fixed top-24 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-40 animate-fade-in-up">
          ✓ Adicionado ao carrinho!
        </div>
      )}

      {/* Fixed Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-950/95 backdrop-blur-md shadow-lg border-b border-amber-500/20' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-red-600 rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-white">🍔</span>
              </div>
              <div>
                <h1 className="text-2xl font-black text-white tracking-tight">RESENHA</h1>
                <p className="text-xs text-amber-400 font-semibold">BURGER PREMIUM</p>
              </div>
            </div>

            {/* Cart Button */}
            <div className="relative">
              <button 
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="relative bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-red-600/50 transform hover:-translate-y-1"
              >
                <ShoppingCart size={20} />
                <span className="hidden sm:inline">Carrinho</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-400 text-slate-950 text-xs font-black w-6 h-6 rounded-full flex items-center justify-center animate-pulse">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Cart Dropdown */}
              {isCartOpen && (
                <div className="absolute right-0 mt-2 w-96 bg-slate-900 border border-slate-700 rounded-lg shadow-2xl z-50 max-h-96 overflow-y-auto">
                  {cartItems.length === 0 ? (
                    <div className="p-8 text-center">
                      <ShoppingCart size={48} className="mx-auto text-slate-600 mb-4" />
                      <p className="text-slate-400">Seu carrinho está vazio</p>
                      <p className="text-sm text-slate-500 mt-2">Adicione itens do cardápio</p>
                    </div>
                  ) : (
                    <>
                      {/* Items */}
                      <div className="p-4 space-y-4 border-b border-slate-700">
                        {cartItems.map((item) => (
                          <div key={item.id} className="flex items-center justify-between bg-slate-800/50 p-3 rounded-lg">
                            <div className="flex-1">
                              <h4 className="font-bold text-white text-sm">{item.name}</h4>
                              <p className="text-sm text-amber-400">R$ {item.price.toFixed(2)}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                className="p-1 hover:bg-slate-700 rounded"
                              >
                                <Minus size={14} className="text-slate-400" />
                              </button>
                              <span className="w-5 text-center text-white font-bold text-sm">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-1 hover:bg-slate-700 rounded"
                              >
                                <Plus size={14} className="text-slate-400" />
                              </button>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="p-1 hover:bg-red-600/20 rounded ml-2"
                              >
                                <X size={14} className="text-red-500" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Total */}
                      <div className="p-4 space-y-4">
                        <div className="flex justify-between items-center text-lg font-bold">
                          <span className="text-white">Total:</span>
                          <span className="text-amber-400">R$ {cartTotal.toFixed(2)}</span>
                        </div>
                        <button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-red-600/50">
                          Finalizar Pedido
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 w-fit">
              <Flame size={16} className="text-amber-400" />
              <span className="text-sm font-semibold text-amber-400">Mais Pedido de Salvador</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight">
                Cada Mordida é <span className="bg-gradient-to-r from-amber-400 to-red-500 bg-clip-text text-transparent">Pura Emoção</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-lg">
                Hambúrgueres artesanais preparados na hora com ingredientes premium. Blend selecionado, pão brioche dourado e molhos exclusivos que fazem a diferença.
              </p>
            </div>

            {/* Trust Signals */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4 text-center hover:border-amber-500/50 transition-colors">
                <div className="text-2xl font-black text-amber-400">2.847</div>
                <div className="text-xs text-slate-400 font-semibold">Avaliações</div>
              </div>
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4 text-center hover:border-amber-500/50 transition-colors">
                <div className="text-2xl font-black text-amber-400">4.9★</div>
                <div className="text-xs text-slate-400 font-semibold">Nota Média</div>
              </div>
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4 text-center hover:border-amber-500/50 transition-colors">
                <div className="text-2xl font-black text-amber-400">30min</div>
                <div className="text-xs text-slate-400 font-semibold">Entrega Rápida</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-2xl hover:shadow-red-600/50 transform hover:-translate-y-1 group">
                <span>Pedir Agora</span>
                <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
              </button>
              <button className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400/10 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300">
                Ver Cardápio
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 sm:h-full min-h-96 animate-fade-in-delayed">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-red-500/10 to-transparent rounded-3xl blur-3xl" />
            <img 
              src="/manus-storage/burger-hero-banner_75459556.png" 
              alt="Hambúrgueres Premium Resenha"
              className="w-full h-full object-cover rounded-3xl shadow-2xl relative z-10 hover:scale-105 transition-transform duration-500"
            />
            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 px-6 py-3 rounded-full font-black text-sm shadow-xl z-20 animate-bounce">
              ⭐ Mais Pedido
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-800/50 border-y border-slate-700/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, title: 'Ingredientes Premium', desc: 'Selecionados com cuidado' },
              { icon: Clock, title: 'Preparado na Hora', desc: 'Sempre fresquinho' },
              { icon: Truck, title: 'Entrega Rápida', desc: 'Em 30-45 minutos' },
              { icon: Heart, title: 'Muito Recheio', desc: 'Burger generoso' }
            ].map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-lg hover:bg-slate-700/30 transition-colors">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <benefit.icon size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white">{benefit.title}</h3>
                  <p className="text-sm text-slate-400">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Nosso <span className="bg-gradient-to-r from-amber-400 to-red-500 bg-clip-text text-transparent">Cardápio</span>
            </h2>
            <p className="text-slate-400 text-lg">Escolha sua categoria favorita</p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              { id: 'smash', label: 'Smash Burger', icon: '🍔' },
              { id: 'premium', label: 'Premium Burger', icon: '👑' },
              { id: 'combos', label: 'Combos', icon: '🎁' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-3 rounded-lg font-bold transition-all duration-300 flex items-center gap-2 ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-600/50'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentProducts.map((product, idx) => (
              <div
                key={product.id}
                className="group bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden hover:border-amber-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/20 transform hover:-translate-y-2"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden bg-slate-900">
                  {product.badge && (
                    <div className={`absolute top-4 left-4 z-10 px-4 py-2 rounded-full font-black text-sm ${
                      product.badgeColor === 'gold'
                        ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950'
                        : 'bg-gradient-to-r from-red-500 to-red-600 text-white'
                    }`}>
                      {product.badge}
                    </div>
                  )}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Title & Rating */}
                  <div>
                    <h3 className="text-2xl font-black text-white mb-2">{product.name}</h3>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-slate-400">{product.reviews} avaliações</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed">{product.description}</p>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                    <div className="text-3xl font-black text-amber-400">
                      R$ {product.price.toFixed(2)}
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white p-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-red-600/50 transform hover:scale-110"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50 border-y border-slate-700/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              O Que Nossos Clientes Dizem
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'João Silva', text: 'Melhor hamburgueria de Salvador! Chegou quentinho e muito saboroso.', rating: 5 },
              { name: 'Maria Santos', text: 'Ingredientes de qualidade, preparação impecável. Voltarei com certeza!', rating: 5 },
              { name: 'Pedro Costa', text: 'Entrega rápida, burger suculento e bem recheado. Recomendo!', rating: 5 }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-6 space-y-4 hover:border-amber-500/30 transition-colors">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 italic">"{testimonial.text}"</p>
                <p className="font-bold text-white">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-red-600 to-red-700 rounded-3xl p-12 text-center space-y-6 hover:shadow-2xl hover:shadow-red-600/50 transition-all">
          <h2 className="text-4xl sm:text-5xl font-black text-white">
            Pronto para Experimentar?
          </h2>
          <p className="text-xl text-red-100">
            Faça seu pedido agora e receba em 30-45 minutos
          </p>
          <button className="bg-white text-red-600 hover:bg-slate-100 px-10 py-4 rounded-lg font-black text-lg transition-all duration-300 hover:shadow-xl transform hover:scale-105">
            Pedir Agora
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-black text-white mb-4">Resenha Burger</h3>
              <p className="text-slate-400 text-sm">Hambúrgueres premium preparados com paixão em Salvador.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Horário</h4>
              <p className="text-slate-400 text-sm">Seg-Dom: 11h às 23h</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Entrega</h4>
              <p className="text-slate-400 text-sm">30-45 minutos em Salvador</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Contato</h4>
              <p className="text-slate-400 text-sm">(71) 99999-9999</p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
            <p>&copy; 2024 Resenha Burger. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInDelayed {
          0% {
            opacity: 0;
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-fade-in-delayed {
          animation: fadeInDelayed 1s ease-out 0.3s both;
        }

        .animate-bounce {
          animation: bounce 2s infinite;
        }

        .animate-fade-in-up {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
