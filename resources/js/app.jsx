import './bootstrap';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import PortfolioApp from './PortfolioApp';

const rootEl = document.getElementById('app');

if (rootEl) {
    createRoot(rootEl).render(
        <StrictMode>
            <PortfolioApp />
        </StrictMode>
    );
}
