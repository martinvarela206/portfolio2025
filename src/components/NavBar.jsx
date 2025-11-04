import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const links = [
    { to: '/', label: 'Martin Varela' },
    { to: '/experiencia-laboral', label: 'Experiencia Laboral' },
    { to: '/educacion', label: 'Educación' },
    { to: '/mas-experiencias', label: 'Más Experiencias' },
    { to: '/cv-mit', label: 'CV MIT' },
    { to: '/load-data', label: 'Cargar Datos' },
  ];

  return (
  <div className="flex justify-center m-8">
      {/* Menú hamburguesa visible solo en móvil */}
      <div className="md:hidden flex items-center">
        <button
          className="p-2 rounded-full bg-[#18558B] text-white focus:outline-none shadow-lg"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
        >
          {/* Icono hamburguesa */}
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FC8F57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-menu">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        {/* Menú desplegable */}
        {open && (
          <nav className="absolute top-20 left-0 w-full bg-[#18558B] shadow-lg z-50">
            <div className="flex flex-col items-center gap-2 py-4">
              {links.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`w-11/12 px-4 py-2 rounded text-white font-medium transition-colors duration-200 hover:bg-[#34A5CD] hover:text-[#18558B] text-center ${link.to === '/' ? 'text-[#34A5CD]' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
      {/* Menú normal en desktop */}
      <nav className="hidden md:flex gap-4 py-2 px-4 bg-[#18558B] rounded-full items-center mx-auto shadow-lg">
        {links.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className={`px-4 py-2 rounded font-medium text-white transition-colors duration-200 hover:bg-[#34A5CD] hover:text-[#18558B] ${link.to === '/' ? 'text-[#34A5CD] font-bold' : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}