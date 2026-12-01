import { readWorkRoute } from './data/workNavigation';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Gallery from './components/Gallery/Gallery';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';

function App({ path }: { path: string }) {
  const { isWork, category } = readWorkRoute(path);
  return (
    <>
      <Header />

      {isWork ? (
        <main className="work-page" aria-label="Our Work">
          <Gallery category={category} />
        </main>
      ) : (
        <main>
          <Hero />
          <Services />
          <About />
          <Contact />
        </main>
      )}

      <Footer />
    </>
  );
}

export default App;
