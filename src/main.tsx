import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initUrlParamPropagation } from './utils/urlParams';

initUrlParamPropagation();

createRoot(document.getElementById('root')!).render(<App />);
