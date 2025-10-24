import { FC, useEffect, useState } from 'react';
import { Hero } from '../Hero';
import { QuoteForm } from '../QuoteForm';

const HeroPlusForm: FC = () => {
  const [isDesktop, setIsDesktop] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1200);
    };

    // Checa imediatamente ao montar
    setIsDesktop(window.innerWidth > 1200);

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section id="hero">
      <div className="hero-section">
        <Hero variant="Default" isDesktop={isDesktop} />
        {!isDesktop && (
          <div className="form-container">
            <QuoteForm />
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroPlusForm;
