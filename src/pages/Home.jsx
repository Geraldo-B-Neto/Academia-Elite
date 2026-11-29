import { useEffect } from 'react';
import Hero from '../components/Hero/Hero';
import Manifesto from '../components/Manifesto/Manifesto';
import Modalities from '../components/Modalities/Modalities';
import Team from '../components/Team/Team';
import Plans from '../components/Plans/Plans';
import Testimonials from '../components/Testimonials/Testimonials';
import Gallery from '../components/Gallery/Gallery';
import Location from '../components/Location/Location';
import Events from '../components/Events/Events';
import Cta from '../components/Cta/Cta';

export default function Home() {
  useEffect(() => {
    document.title = 'Academia Elite | Patrocínio - MG';
  }, []);

  return (
    <>
      <Hero />
      <Manifesto />
      <Modalities />
      <Team />
      <Plans />
      <Testimonials />
      <Gallery />
      <Location />
      <Events />
      <Cta />
    </>
  );
}
