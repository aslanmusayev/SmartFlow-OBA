import React, { useState } from 'react';
import { FiSearch, FiShoppingCart, FiCreditCard, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';

const products = [
    { id: 1, name: 'Süd 1L', price: 1.80, image: '🥛' },
    { id: 2, name: 'Çörək', price: 0.65, image: '🍞' },
    { id: 3, name: 'Yağ 200g', price: 4.50, image: '🧈' },
    { id: 4, name: 'Şəkər tozu 1kg', price: 1.20, image: '🍬' },
    { id: 5, name: 'Sultan Çay 250g', price: 6.90, image: '☕' },
    { id: 6, name: 'Yumurta (10 ədəd)', price: 2.10, image: '🥚' },
];

const POS = () => {
    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
        } else {
            setCart([...cart, { ...product, qty: 1 }]);
        }
    };

    const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    return (
        <div className="flex gap-6 h-[calc(100vh-120px)] overflow-hidden">
            {/* Products Grid */}
            <div className="flex-[2] space-y-6 overflow-y-auto pr-2">
                <div className="relative">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Məhsul axtar və ya barkod oxut..."
                        className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-3 text-white focus:border-primary outline-none text-lg"
                    />
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.map(p => (
                        <div
                            key={p.id}
                            onClick={() => addToCart(p)}
                            className="card flex flex-col items-center justify-center p-6 cursor-pointer hover:border-primary group"
                        >
                            <span className="text-5xl mb-4 group-hover:scale-110 transition">{p.image}</span>
                            <h4 className="font-bold text-white text-center">{p.name}</h4>
                            <p className="text-primary font-bold mt-2">₼ {p.price.toFixed(2)}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Cart Sidebar */}
            <div className="flex-1 bg-card rounded-2xl border border-border flex flex-col">
                <div className="p-4 border-b border-border flex items-center gap-2">
                    <FiShoppingCart className="text-primary text-xl" />
                    <h2 className="text-xl font-bold">Cari Səbət</h2>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {cart.length === 0 ? (
                        <div className="text-center text-gray-500 mt-20">Səbət boşdur</div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="flex justify-between items-center bg-dark p-3 rounded-lg border border-border">
                                <div>
                                    <h4 className="font-bold text-sm text-white">{item.name}</h4>
                                    <p className="text-xs text-gray-400">₼ {item.price.toFixed(2)} x {item.qty}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button className="text-primary font-bold">₼ {(item.price * item.qty).toFixed(2)}</button>
                                    <button onClick={() => setCart(cart.filter(i => i.id !== item.id))} className="text-red-500/50 hover:text-red-500 ml-2">
                                        <FiTrash2 />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="p-6 border-t border-border bg-[#1f2329] rounded-b-2xl space-y-4">
                    <div className="flex justify-between text-gray-400">
                        <span>Subtotal</span>
                        <span>₼ {total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-white text-2xl font-bold border-t border-border/50 pt-2">
                        <span>Cəmi</span>
                        <span className="text-primary">₼ {total.toFixed(2)}</span>
                    </div>
                    <button className="btn w-full py-4 text-xl mt-4 justify-center">
                        <FiCreditCard /> ÖDƏNİŞƏ KEÇ
                    </button>
                </div>
            </div>
        </div>
    );
};

export default POS;
