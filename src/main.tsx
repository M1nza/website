import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './app';
import './styles/site.css';
import './styles/dialogs.css';
import './styles/responsive.css';

const root = document.getElementById('root');
if (!root) throw new Error('Missing portfolio root');
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
