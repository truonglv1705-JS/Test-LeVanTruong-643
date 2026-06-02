'use client';

import React from "react";
import {Home, Compass, User} from 'lucide-react';

export default function Navigation(){
    const menuItems = [
        {icon: <Home className="w-6 h-6"/>, label: 'Trang chủ'},
        {icon: <Compass className="w-6 h-6"/>, label: 'Khám phá'},
        {icon: <User className="w-6 h-6"/>, label: 'Hồ sơ'}
    ];

    return (
        <nav className="fixed z-50
            bottom-0 left-0 right-0 h-16 bg-black border-t border-zinc-800 flex justify-around items-center
            md:top-0 md:bottom-0 md:right-auto md:w-64 md:h-screen md:border-t-0 md:border-r md:flex-col md:justify-start md:pt-8 md:px-4 md:gap-4">
        
            <div className="hidden md:block text-xl font-bold text-white mb-8 px-4">
                ShortsApp
            </div>
            {menuItems.map((item, index) => (
                <button 
                    key={index}
                    className="flex items-center gap-4 text-gray-400 hover:text-white w-full py-3 px-4 rounded-lg hover:bg-zinc-900 transition-all">

                    {item.icon}   
                    <span className="hidden md:inline text-sm font-medium">{item.label}</span>
                </button>
            ))}
        </nav>
    )
}