import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import CvMit from '../pages/CvMit';
import Educacion from '../pages/Educacion';
import ExpLaboral from '../pages/ExpLaboral';
import MoreExp from '../pages/MoreExp';
import CargarDatos from './CargarDatos';

import Crud from '../components/Crud';

export default function ContentRouter() {
  return (
    <div className="content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experiencia-laboral" element={<ExpLaboral />} />
        <Route path="/educacion" element={<Educacion />} />
        <Route path="/mas-experiencias" element={<MoreExp />} />
        <Route path="/cv-mit" element={<CvMit />} />
        <Route path="/load-data" element={<CargarDatos />} />
  <Route path="/crud" element={<Crud />} />
      </Routes>
    </div>
  );
}