import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { projects, type Project } from './content/projects';
import { profile } from './content/profile';
import { Dialog } from './features/Dialog';
import {
  closeResume,
  followPortfolioLink,
  homeUrl,
  routeHistory,
  useHash,
} from './features/navigation';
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
const title = `${profile.name} — Artificial Intelligence & Data Science`;

export function App({
  staticProject,
  staticDetail,
}: { staticProject?: Project; staticDetail?: ReactNode } = {}) {
  const hash = useHash();
  const project = staticProject ?? projects.find((item) => hash === `#project/${item.id}`);
  const badProject = !project && hash.startsWith('#project/');
  const caseOpen = Boolean(project || badProject);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const origin = useRef<ReturnType<typeof routeHistory>>(undefined);

  useLayoutEffect(() => {
    if (staticProject) return;
    if (hash.startsWith('#project/')) {
      origin.current = routeHistory();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (hash === '#resume') {
      origin.current = routeHistory();
      return;
    }

    const previous = origin.current;
    origin.current = undefined;
    if (previous?.hash === hash) {
      window.scrollTo({ top: previous.scroll, behavior: 'instant' });
      if (previous.focus) document.getElementById(previous.focus)?.focus({ preventScroll: true });
      return;
    }
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    if (target instanceof HTMLDetailsElement) target.open = true;
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }, [hash, staticProject]);

  useEffect(() => {
    if (!staticProject) document.title = project ? `${project.short} — ${profile.name}` : title;
  }, [project, staticProject]);

  return (
    <div onClick={(event) => followPortfolioLink(event, Boolean(staticProject))}>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          if (caseOpen) {
            event.preventDefault();
            document.getElementById('main')?.focus();
          }
        }}
      >
        Skip to content
      </a>
      <Header
        hash={hash}
        caseOpen={caseOpen}
        staticPage={Boolean(staticProject)}
        onAsk={() => setAssistantOpen(true)}
      />
      <main id="main" tabIndex={-1}>
        {!staticProject && (
          <div id="content" tabIndex={-1} hidden={caseOpen}>
            <Hero />
            <Work />
            <Experience />
            <About />
            <Skills />
            <Journey />
            <Contact />
          </div>
        )}
        {project &&
          (staticDetail ?? (
            <Suspense
              fallback={
                <p className="section wrap" role="status">
                  Opening case study…
                </p>
              }
            >
              <ProjectDetail key={project.id} project={project} />
            </Suspense>
          ))}
        {badProject && (
          <section className="section wrap unavailable" aria-labelledby="unavailable-title">
            <h1 id="unavailable-title">Case study unavailable</h1>
            <a className="button secondary" href="#catalogue">
              Browse all projects
            </a>
          </section>
        )}
      </main>
      <Footer staticPage={Boolean(staticProject)} />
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
            <Assistant
              onFollow={() => setAssistantOpen(false)}
              homeBase={staticProject ? homeUrl : ''}
              projectId={project?.id}
            />
          </Suspense>
        </Dialog>
      )}
      {hash === '#resume' && (
        <Dialog title="Résumé" onClose={closeResume} className="resume-dialog">
          <Suspense
            fallback={
              <p className="dialog-loading" role="status">
                Opening résumé…
              </p>
            }
          >
            <Resume />
          </Suspense>
        </Dialog>
      )}
    </div>
  );
}
