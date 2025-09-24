// src/components/layouts/PublicLayout.tsx
'use client';

import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { ShoppingCartIcon, UserIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import the AccordionFooter component with no SSR
const AccordionFooter = dynamic(() => import('@/components/ui/AccordionFooter'), {
  ssr: false,
});

// Import the SocialIcon component
import SocialIcon from '@/components/ui/SocialIcon';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100 w-full flex-shrink-0">
        {/* Top Bar - Promo Banner */}
        <div className="bg-amber-50 text-amber-800 text-sm text-center py-1.5 px-4 w-full">
          <p>Envío gratis en compras superiores a $50.000</p>
        </div>
        
        {/* Main Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center group">
                <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent transition-all duration-300 group-hover:opacity-90">
                  MiTienda
                </span>
              </Link>
            </div>

            {/* Search Bar - Hidden on mobile, visible on larger screens */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-4">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Buscar productos, marcas y más..."
                  className="w-full rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 pl-4 pr-12 py-2.5 text-sm transition-all duration-200 placeholder-gray-400"
                />
                <button 
                  className="absolute right-0 top-0 h-full px-4 text-gray-500 hover:text-amber-600 transition-colors duration-200"
                  aria-label="Buscar productos"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-4">
              <Link href="/cart" className="text-gray-600 hover:text-amber-600 relative">
                <ShoppingCartIcon className="h-6 w-6" />
                <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  0
                </span>
              </Link>
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-amber-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-amber-500"
                aria-expanded="false"
              >
                <span className="sr-only">Abrir menú principal</span>
                {isMenuOpen ? (
                  <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link
                href="/cart"
                className="flex items-center text-gray-600 hover:text-amber-600 transition-colors duration-200 relative"
                aria-label="Carrito de compras"
              >
                <ShoppingCartIcon className="h-6 w-6" />
                <span className="ml-1">Carrito</span>
                <span className="absolute -top-2 -right-6 bg-amber-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  0
                </span>
              </Link>
              
              {session ? (
                <Link
                  href="/dashboard"
                  className="flex items-center text-gray-600 hover:text-amber-600 transition-colors duration-200"
                  aria-label="Mi cuenta"
                >
                  <UserIcon className="h-6 w-6" />
                  <span className="ml-1">Mi Cuenta</span>
                </Link>
              ) : (
                <Link
                  href="/auth/login"
                  className="flex items-center text-gray-600 hover:text-amber-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  <UserIcon className="h-5 w-5 mr-1" />
                  <span>Iniciar Sesión</span>
                </Link>
              )}
            </nav>
          </div>
        </div>

        {/* Mobile menu, show/hide based on menu state */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {/* Mobile Search Bar */}
              <div className="px-2 py-3">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Buscar productos..."
                    className="w-full rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 pl-4 pr-10 py-2.5 text-sm transition-all duration-200 placeholder-gray-400"
                  />
                  <button 
                    className="absolute right-0 top-0 h-full px-4 text-gray-500 hover:text-amber-600"
                    aria-label="Buscar productos"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              
              {session ? (
                <>
                  <Link
                    href="/dashboard"
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-amber-600"
                    onClick={toggleMenu}
                  >
                    Mi Cuenta
                  </Link>
                  <Link
                    href="/orders"
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-amber-600"
                    onClick={toggleMenu}
                  >
                    Mis Pedidos
                  </Link>
                </>
              ) : (
                <Link
                  href="/auth/login"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-amber-600"
                  onClick={toggleMenu}
                >
                  Iniciar Sesión
                </Link>
              )}
              
              <div className="border-t border-gray-200 mt-2 pt-2">
                <h3 className="px-3 text-sm font-medium text-gray-500 uppercase tracking-wider">Categorías</h3>
                <Link
                  href="/category/electronics"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-amber-600"
                  onClick={toggleMenu}
                >
                  Electrónica
                </Link>
                <Link
                  href="/category/clothing"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-amber-600"
                  onClick={toggleMenu}
                >
                  Ropa
                </Link>
                <Link
                  href="/category/home"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-amber-600"
                  onClick={toggleMenu}
                >
                  Hogar
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Contenido principal */}
      <main className="flex-1 w-full">
        <div className="min-h-[calc(100vh-200px)]">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-gray-800 to-gray-900 text-white w-full mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Accordion */}
          <div className="md:hidden py-4">
            <AccordionFooter />
          </div>
          
          {/* Desktop Footer */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-8 py-8">
            {/* Brand Info */}
            <div className="space-y-4">
              <Link href="/" className="inline-block">
                <span className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                  MiTienda
                </span>
              </Link>
              <p className="text-gray-400 text-sm">
                Los mejores productos al mejor precio.
              </p>
              <div className="flex space-x-4 pt-2">
                {['facebook', 'instagram', 'twitter'].map((social) => (
                  <a key={social} href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-200">
                    <span className="sr-only">{social}</span>
                    <SocialIcon name={social} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-amber-400 tracking-wider uppercase mb-4">Explorar</h3>
              <ul className="space-y-2">
                {['Electrónica', 'Ropa', 'Hogar', 'Ofertas'].map((item) => (
                  <li key={item}>
                    <Link 
                      href={`/category/${item.toLowerCase()}`} 
                      className="text-sm text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-sm font-semibold text-amber-400 tracking-wider uppercase mb-4">Ayuda</h3>
              <ul className="space-y-2">
                {['Envíos', 'Devoluciones', 'Preguntas Frecuentes', 'Contacto'].map((item) => (
                  <li key={item}>
                    <Link 
                      href={`/help/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                      className="text-sm text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-sm font-semibold text-amber-400 tracking-wider uppercase mb-4">Newsletter</h3>
              <p className="text-sm text-gray-300 mb-3">Ofertas exclusivas en tu email</p>
              <form className="space-y-2">
                <input
                  type="email"
                  placeholder="Tu correo"
                  className="w-full px-3 py-2 rounded text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white px-3 py-2 rounded text-sm font-medium transition-colors duration-200"
                >
                  Suscribirse
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 py-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
              <p className="text-xs text-gray-400 text-center md:text-left">
                &copy; {new Date().getFullYear()} MiTienda. Todos los derechos reservados.
              </p>
              <div className="flex justify-center space-x-4">
                {['Privacidad', 'Términos', 'Mapa del sitio'].map((item) => (
                  <Link 
                    key={item}
                    href={`/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                    className="text-xs text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}