import { FC } from 'react';
import HeroPlusForm from '../../components/HomePlusForm';
import Features from '../../components/Features';
import Services from '../../components/Services';

const Home: FC = () => {
  return (
    <>
      <HeroPlusForm />
      <section id="features">
       <Features />
       <Services />
      </section>
    </>
  );
};

export default Home;
