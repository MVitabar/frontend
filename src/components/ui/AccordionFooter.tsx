import { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

type AccordionItem = {
  title: string;
  links: { text: string; href: string }[];
};

const accordionItems: AccordionItem[] = [
  {
    title: 'Explorar',
    links: [
      { text: 'Electrónica', href: '/category/electronics' },
      { text: 'Ropa', href: '/category/clothing' },
      { text: 'Hogar', href: '/category/home' },
      { text: 'Ofertas', href: '/category/offers' },
    ],
  },
  {
    title: 'Ayuda',
    links: [
      { text: 'Envíos', href: '/help/shipping' },
      { text: 'Devoluciones', href: '/help/returns' },
      { text: 'Preguntas Frecuentes', href: '/help/faq' },
      { text: 'Contacto', href: '/help/contact' },
    ],
  },
  {
    title: 'Newsletter',
    links: [],
  },
];

export default function AccordionFooter() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-1 bg-gradient-to-b from-gray-800 to-gray-900 -mx-4 px-4 py-2">
      {accordionItems.map((item, index) => (
        <div key={item.title} className="border-b border-gray-700">
          <button
            onClick={() => toggleAccordion(index)}
            className="w-full flex justify-between items-center py-2.5 px-1 text-left text-sm font-normal text-gray-300 hover:text-gray-100 focus:outline-none transition-colors duration-200"
          >
            <span className="text-gray-200">{item.title}</span>
            {openIndex === index ? (
              <ChevronUpIcon className="h-3.5 w-3.5 text-gray-400" />
            ) : (
              <ChevronDownIcon className="h-3.5 w-3.5 text-gray-400" />
            )}
          </button>
          
          {(openIndex === index) && (
            <div className="pb-3 px-1 space-y-2">
              {item.links.length > 0 ? (
                <ul className="space-y-2 pl-1">
                  {item.links.map((link) => (
                    <li key={link.href}>
                      <Link 
                        href={link.href}
                        className="text-sm text-gray-400 hover:text-amber-300 transition-colors duration-200 block py-1"
                      >
                        {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="pt-1">
                  <p className="text-xs text-gray-400 mb-2">Ofertas exclusivas en tu email</p>
                  <form className="space-y-2">
                    <input
                      type="email"
                      placeholder="Tu correo"
                      className="w-full px-3 py-2 rounded text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-amber-500 bg-gradient-to-b from-gray-800 to-gray-900"
                    />
                    <button
                      type="submit"
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white px-3 py-2 rounded text-sm font-medium transition-colors duration-200 bg-gradient-to-b from-gray-800 to-gray-900"
                    >
                      Suscribirse
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
