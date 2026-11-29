import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import TrainerPage from './pages/TrainerPage/TrainerPage';
import ModalityPage from './pages/ModalityPage/ModalityPage';
import NotFound from './pages/NotFound/NotFound';

/** Ao trocar de rota: rola para a âncora (#secao) ou para o topo, e ativa as animações de entrada. */
function useRouteEffects() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-on-scroll:not(.is-revealed)');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.12 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
}

export default function App() {
  useRouteEffects();

  return (
    <div className="page">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/professores/:slug" element={<TrainerPage />} />
          <Route path="/modalidades/:slug" element={<ModalityPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
