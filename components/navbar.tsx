"use client"

// import {useEffect, useState} from "react";
//
// const useScrollPosition = () => {
//     const [isScroll, setScroll] = useState(false)
//
//     const handleScroll = (e: any) => {
//         const currentPosition = e.target.scrollTop;
//         if (currentPosition == 0){
//             setScroll(false)
//         }
//         else{
//             setScroll(true)
//         }
//     };
//
//     useEffect(() => {
//         // Добавляем слушателя события скролла при монтировании компонента
//
//         // @ts-ignore
//         document.addEventListener('scroll', handleScroll);
//
//         return ()=>{
//             // @ts-ignore
//             document.removeEventListener("scroll", handleScroll)
//         }
//     }, []); // Пустой массив зависимостей для вызова useEffect только при монтировании и размонтировании
//
//     return isScroll;
// };


import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-black/50 backdrop-blur-lg">
                <Link href="/" className="text-xl font-bold text-white tracking-tighter hover:text-white/80 transition-colors z-50">
                    Hoprik
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                        Главная
                    </Link>
                    <Link href="/projects" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                        Проекты
                    </Link>
                    <Link href="/shortener" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                        Сократитель
                    </Link>
                </div>

                {/* Mobile Burger Button */}
                <button className="md:hidden p-2 text-white z-50 relative" onClick={toggleMenu}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center space-y-8 md:hidden"
                    >
                        <Link href="/" onClick={closeMenu} className="text-2xl font-medium text-white hover:text-blue-400 transition-colors">
                            Главная
                        </Link>
                        <Link href="/projects" onClick={closeMenu} className="text-2xl font-medium text-white hover:text-blue-400 transition-colors">
                            Проекты
                        </Link>
                        <Link href="/shortener" onClick={closeMenu} className="text-2xl font-medium text-white hover:text-blue-400 transition-colors">
                            Сократитель
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

export default Navbar