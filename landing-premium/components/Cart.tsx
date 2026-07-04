import { ShoppingCart, X, Plus, Minus } from 'lucide-react';
import { useState } from 'react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  onAddItem: (item: CartItem) => void;
  onRemoveItem: (id: number) => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
}

export function Cart({ items, onRemoveItem, onUpdateQuantity }: CartProps) {
  const [isOpen, setIsOpen] = useState(false);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="relative">
      {/* Cart Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-red-600/50 transform hover:scale-105"
      >
        <ShoppingCart size={20} />
        <span className="hidden sm:inline">Carrinho</span>
        {itemCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-amber-400 text-slate-950 text-xs font-black w-6 h-6 rounded-full flex items-center justify-center animate-pulse">
            {itemCount}
          </span>
        )}
      </button>

      {/* Cart Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-slate-900 border border-slate-700 rounded-lg shadow-2xl z-50 max-h-96 overflow-y-auto">
          {items.length === 0 ? (
            <div className="p-8 text-center">
              <ShoppingCart size={48} className="mx-auto text-slate-600 mb-4" />
              <p className="text-slate-400">Seu carrinho está vazio</p>
              <p className="text-sm text-slate-500 mt-2">Adicione itens do cardápio</p>
            </div>
          ) : (
            <>
              {/* Items */}
              <div className="p-4 space-y-4 border-b border-slate-700">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between bg-slate-800/50 p-3 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-bold text-white">{item.name}</h4>
                      <p className="text-sm text-amber-400">R$ {item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="p-1 hover:bg-slate-700 rounded"
                      >
                        <Minus size={16} className="text-slate-400" />
                      </button>
                      <span className="w-6 text-center text-white font-bold">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-slate-700 rounded"
                      >
                        <Plus size={16} className="text-slate-400" />
                      </button>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1 hover:bg-red-600/20 rounded ml-2"
                      >
                        <X size={16} className="text-red-500" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="p-4 space-y-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span className="text-white">Total:</span>
                  <span className="text-amber-400">R$ {total.toFixed(2)}</span>
                </div>
                <button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 rounded-lg transition-all duration-300 hover:shadow-lg">
                  Finalizar Pedido
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
