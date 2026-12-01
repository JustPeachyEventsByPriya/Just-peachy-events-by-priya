import { useEffect, useRef, useSyncExternalStore } from 'react';
import { readWorkRoute } from './data/workNavigation';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Gallery from './components/Gallery/Gallery';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';

function subscribeToHash(listener: () => void) {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
}
const getHash = () => window.location.hash;

function App() {
  const hash = useSyncExternalStore(subscribeToHash, getHash);
  const { isWork, category } = readWorkRoute(hash);
  const workPage = useRef<HTMLElement>(null);
  const wasWork = useRef(false);
  useEffect(() => {
    if (isWork && !wasWork.current) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      workPage.current?.focus({ preventScroll: true });
    } else if (!isWork && wasWork.current) {
      const section = document.getElementById(hash.slice(1));
      if (section) section.scrollIntoView();
      else window.scrollTo({ top: 0, behavior: 'instant' });
    }
    wasWork.current = isWork;
  }, [hash, isWork]);
  return (
    <>
      <Header />

      <main hidden={isWork}>
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>

      {isWork && <main className="work-page" ref={workPage} tabIndex={-1} aria-label="Our Work"><Gallery category={category} /></main>}

      <Footer />
    </>
  );
}

export default App;