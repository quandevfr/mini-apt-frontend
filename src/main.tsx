// Libs
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { MotionConfig } from 'motion/react';

// Components
import App from './App.tsx';

// Context
import { AuthProvider } from './context/AuthContext.tsx';
import { store } from './store/store.ts';

// Styles
import './global.css';
import AppInitializer from '@/components/common/AppInitializer.tsx';
import { ThemeProvider } from '@/themes/ThemeProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
        <AppInitializer>
          <AuthProvider>
            <MotionConfig reducedMotion="user">
              <App />
            </MotionConfig>
          </AuthProvider>
        </AppInitializer>
      </ThemeProvider>
    </Provider>
  </StrictMode>
);
