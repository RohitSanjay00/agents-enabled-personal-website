import { Navigation } from './components/Navigation';
import { Hero } from './sections/Hero';
import { WhoAmI } from './sections/WhoAmI';
import { Journey } from './sections/Journey';
import { Skills } from './sections/Skills';
import { Contact } from './sections/Contact';
import './styles/global.css';

function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <WhoAmI />
        <Journey />
        <Skills />
        <Contact />
      </main>
    </>
  );
}

export default App;
