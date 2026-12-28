import Background, { Skills } from "./components/Background";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Opening from "./components/Opening";
import Projects from "./components/Projects";
import Work from "./components/Work";
import { UI } from "./content/site";
import { useDeepLink } from "./hooks/useDeepLink";

export default function App() {
  useDeepLink();
  return (
    <>
      <a className="skip" href="#main">
        {UI.skipLink}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Opening />
        <Work />
        <Projects />
        <Skills />
        <Background />
        <Contact />
      </main>
    </>
  );
}
