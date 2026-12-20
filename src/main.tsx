import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './app';
import { projects } from './content/projects';
import './styles/site.css';
import './styles/dialogs.css';
import './styles/responsive.css';

const root = document.getElementById('root');
if (!root) throw new Error('Missing portfolio root');
const container = root;

async function mount() {
  const devProject = import.meta.env.DEV
    ? /^projects\/([^/]+)\/?$/.exec(location.pathname.slice(import.meta.env.BASE_URL.length))?.[1]
    : undefined;
  const project = projects.find(({ id }) => id === (container.dataset.projectId ?? devProject));
  let page = <App />;
  if (project) {
    const { ProjectDetail } = await import('./features/ProjectDetail');
    page = (
      <App staticProject={project} staticDetail={<ProjectDetail project={project} standalone />} />
    );
  }
  if (container.firstElementChild) hydrateRoot(container, page);
  else createRoot(container).render(page);
}

void mount();
