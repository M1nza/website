import { Sparkles } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { projects } from './content/projects';
import { Dialog } from './features/Dialog';
import { closeRoute, followOverlayLink, useHash } from './features/navigation';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { About, Contact, Experience, Footer, Journey, Skills } from './sections/Portfolio';
import { Work } from './sections/Work';

const Assistant = lazy(() =>
  import('./features/Assistant').then(({ Assistant }) => ({ default: Assistant })),
);
const ProjectDetail = lazy(() =>
  import('./features/ProjectDetail').then(({ ProjectDetail }) => ({ default: ProjectDetail })),
);
const Resume = lazy(() => import('./features/Resume').then(({ Resume }) => ({ default: Resume })));

export function App() {
  const hash = useHash();
  const project = projects.find((item) => hash === `#project/${item.id}`);
  const badProject = hash.startsWith('#project/') && !project;
  const [assistantOpen, setAssistantOpen] = useState(false);

  const overlayOrigin = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (hash === '#resume' || hash.startsWith('#project/')) {
      overlayOrigin.current = history.state?.portfolioReturn;
      return;
    }
    const returnedToOrigin = overlayOrigin.current === hash;
    overlayOrigin.current = undefined;
    if (!hash || returnedToOrigin) return;
    const target = document.getElementById(hash.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
    if (target && hash !== '#top') {
      target.scrollIntoView({ block: 'start' });
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }, [hash]);

  return (
    <div onClick={followOverlayLink}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header hash={hash} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work />
        <Experience />
        <About />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <button
        className="assistant-launch"
        type="button"
        onClick={() => setAssistantOpen(true)}
        aria-haspopup="dialog"
      >
        <Sparkles size={19} />
        <span>Ask Minza</span>
      </button>
      {assistantOpen && (
        <Dialog
          title="Portfolio assistant"
          className="assistant-dialog"
          onClose={() => setAssistantOpen(false)}
        >
          <Suspense
            fallback={
              <p className="dialog-loading" role="status">
                Opening assistant…
              </p>
            }
          >
            <Assistant onFollow={() => setAssistantOpen(false)} />
          </Suspense>
        </Dialog>
      )}
      {(project || badProject || hash === '#resume') && (
        <Dialog
          key={hash}
          title={hash === '#resume' ? 'Résumé' : 'Case study'}
          onClose={closeRoute}
          className={hash === '#resume' ? 'resume-dialog' : 'case-dialog'}
        >
          <Suspense
            fallback={
              <p className="dialog-loading" role="status">
                Opening portfolio entry…
              </p>
            }
          >
            {project && <ProjectDetail project={project} />}
            {badProject && (
              <div className="resume-body">
                <h2>Case study unavailable</h2>
                <a className="button secondary" href="#catalogue">
                  Browse all projects
                </a>
              </div>
            )}
            {hash === '#resume' && <Resume />}
          </Suspense>
        </Dialog>
      )}
    </div>
  );
}
