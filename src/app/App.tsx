import { EditProvider } from './context/EditContext';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { EditButton } from './components/EditButton';

export default function App() {
  return (
    <EditProvider>
      <div className="size-full">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <EditButton />
      </div>
    </EditProvider>
  );
}
