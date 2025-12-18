import React from 'react';
import { FiSearch, FiFilter, FiUserPlus, FiMoreVertical } from 'react-icons/fi';
import { motion } from 'framer-motion';

const customers = [
    { id: 1, name: 'Əhməd Məmmədov', phone: '+994 50 123 45 67', points: 450, rank: 'Qızıl', lastVisit: '1 saat əvvəl' },
    { id: 2, name: 'Leyla Əliyeva', phone: '+994 55 987 65 43', points: 120, rank: 'Bürünc', lastVisit: 'Dünən' },
    { id: 3, name: 'Fuad Həsənov', phone: '+994 70 555 11 22', points: 890, rank: 'Platin', lastVisit: '3 saat əvvəl' },
    { id: 4, name: 'Günel Vəliyeva', phone: '+994 51 444 00 99', points: 340, rank: 'Gümüş', lastVisit: '2 gün əvvəl' },
    { id: 5, name: 'Anar Rzayev', phone: '+994 99 777 88 55', points: 50, rank: 'Yeni', lastVisit: 'İndi' },
];

const Customers = () => {
    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white">Müştəri Bazası</h1>
                    <p className="text-gray-400">Vahid CRM sistemi vasitəsilə müştərilərin idarə edilməsi.</p>
                </div>
                <button className="btn">
                    <FiUserPlus /> Yeni Müştəri
                </button>
            </header>

            <div className="card overflow-hidden">
                <div className="p-4 border-b border-border flex gap-4">
                    <div className="flex-1 relative">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Ad və ya telefonla axtarish..."
                            className="w-full bg-dark border border-border rounded-lg pl-10 pr-4 py-2 text-white focus:border-primary outline-none"
                        />
                    </div>
                    <button className="btn-secondary px-4 py-2 flex items-center gap-2 rounded-lg">
                        <FiFilter /> Filtr
                    </button>
                </div>

                <table className="w-full text-left">
                    <thead className="bg-[#1f2329] text-gray-400 text-sm uppercase">
                        <tr>
                            <th className="p-4 font-semibold">Müştəri</th>
                            <th className="p-4 font-semibold">Telefon</th>
                            <th className="p-4 font-semibold">Oba Coin</th>
                            <th className="p-4 font-semibold">Loyallıq</th>
                            <th className="p-4 font-semibold">Son Giriş</th>
                            <th className="p-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {customers.map((c) => (
                            <tr key={c.id} className="hover:bg-[#1f2329] transition-colors">
                                <td className="p-4 font-medium text-white">{c.name}</td>
                                <td className="p-4 text-gray-400">{c.phone}</td>
                                <td className="p-4 text-primary font-bold">{c.points} 🪙</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${c.rank === 'Qızıl' ? 'bg-yellow-500/20 text-yellow-500' :
                                            c.rank === 'Platin' ? 'bg-purple-500/20 text-purple-500' :
                                                c.rank === 'Gümüş' ? 'bg-gray-400/20 text-gray-400' :
                                                    'bg-green-500/20 text-green-500'
                                        }`}>
                                        {c.rank}
                                    </span>
                                </td>
                                <td className="p-4 text-gray-400 text-sm">{c.lastVisit}</td>
                                <td className="p-4 text-right">
                                    <button className="text-gray-500 hover:text-white"><FiMoreVertical /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Customers;
