import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Home from '../pages/Home';
import About from '../pages/AboutUs/About';
import Services from '../pages/Services';
import Team from '../pages/Team';
import Commercial from '../pages/Comercial';
import Residential from '../pages/Residential';
import WhyHireUs from '../pages/WhyHireUs/WhyHireUs';
import CleaningTips from '../pages/CleaningTips';

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="about" element={<About />} />
          <Route path="team" element={<Team />} />
          <Route path="commercial" element={<Commercial />} />
          <Route path="residential" element={<Residential />} />
          <Route path="why-hire-us" element={<WhyHireUs />} />
          <Route path="cleaning-tips" element={<CleaningTips />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;