import '@fontsource/archivo/latin-700.css';
import '@fontsource/archivo/latin-800.css';
import '@fontsource/archivo/latin-900.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-600.css';
import '@fontsource/dm-sans/latin-700.css';

import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initUrlParamPropagation } from './utils/urlParams';

initUrlParamPropagation();

createRoot(document.getElementById('root')!).render(<App />);
