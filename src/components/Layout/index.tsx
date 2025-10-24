import { Outlet } from 'react-router-dom';
import Navbar from '../NavBar';
import Footer from '../Footer';
import { WhatsAppFab } from '../whatsappfab';

const Layout = () => {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
};

export default Layout; 