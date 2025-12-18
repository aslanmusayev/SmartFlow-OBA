import React from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar
} from 'recharts';
import { FiTrendingUp, FiUsers, FiDollarSign, FiShoppingBag, FiPieChart } from 'react-icons/fi';
import { motion } from 'framer-motion';

const data = [
    { name: '09:00', sales: 4000 },
    { name: '11:00', sales: 3000 },
    { name: '13:00', sales: 2000 },
    { name: '15:00', sales: 2780 },
    { name: '17:00', sales: 1890 },
    { name: '19:00', sales: 2390 },
    { name: '21:00', sales: 3490 },
];

const StatCard = ({ title, value, change, icon, color }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="card p-6 flex flex-col justify-between h-40 relative overflow-hidden"
    >
        <div className={`absolute top-0 right-0 p-4 opacity-10 text-6xl ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-gray-400 text-sm mb-1">{title}</p>
            <h3 className="text-3xl font-bold text-white">{value}</h3>
        </div>
        <div className="flex items-center gap-2 mt-4">
            <span className="text-green-500 text-sm font-semibold flex items-center">
                <FiTrendingUp className="mr-1" /> {change}
            </span>
            <span className="text-gray-500 text-xs">bu gün</span>
        </div>
    </motion.div>
);

const Dashboard = () => {
    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white">Xoş Gördük, Admin! 👋</h1>
                    <p className="text-gray-400">OBA Market şəbəkəsinin gündəlik göstəriciləri.</p>
                </div>
                <button className="btn">
                    Hesabat Yüklə
                </button>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Ümumi Satış"
                    value="₼ 42,593"
                    change="+12.5%"
                    icon={<FiDollarSign />}
                    color="text-primary"
                />
                <StatCard
                    title="Müştəri Sayı"
                    value="1,245"
                    change="+8.2%"
                    icon={<FiUsers />}
                    color="text-blue-500"
                />
                <StatCard
                    title="Ortalama Səbət"
                    value="₼ 14.50"
                    change="+2.1%"
                    icon={<FiShoppingBag />}
                    color="text-green-500"
                />
                <StatCard
                    title="Aktiv Kampaniyalar"
                    value="12"
                    change="Sabit"
                    icon={<FiPieChart />}
                    color="text-purple-500"
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
                <div className="card lg:col-span-2 p-6">
                    <h3 className="text-xl font-bold mb-6 text-white">Saatlıq Satış Dinamikası</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f5b026" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#f5b026" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#2d313a" />
                                <XAxis dataKey="name" stroke="#9ca3af" />
                                <YAxis stroke="#9ca3af" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#181b21', border: '1px solid #2d313a', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="sales" stroke="#f5b026" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card p-6">
                    <h3 className="text-xl font-bold mb-6 text-white">Kateqoriya üzrə Pay</h3>
                    <div className="space-y-4">
                        {['Ərzaq', 'İçkilər', 'Şirniyyat', 'Qeyri-Qida'].map((cat, i) => (
                            <div key={cat} className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-white">{cat}</span>
                                    <span className="text-primary font-bold">{40 - i * 5}%</span>
                                </div>
                                <div className="h-2 bg-[#2d313a] rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${40 - i * 5}%` }}
                                        className="h-full bg-gradient-to-r from-primary to-secondary"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
