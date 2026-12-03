import { Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import './i18n';
import { useTranslation } from 'react-i18next';
import { RouterProvider } from "react-router";
import { store } from '@/store/store';
import { Provider } from 'react-redux'
import { Toaster } from 'sonner';

import {

  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,        
      gcTime: 1000 * 60 * 5,       
    },
  },
});

import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { router } from './route.tsx';

function LocalizedToaster() {
  const { i18n } = useTranslation();
  const dir = i18n.dir() === 'rtl' ? 'rtl' : 'ltr';
  return <Toaster position="top-center" richColors dir={dir} />;
}

createRoot(document.getElementById('root')!).render(
 
      // Provide the client to your App
  <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <LocalizedToaster />
        <Suspense fallback={null}>
              <RouterProvider router={router} />
              <App />
        </Suspense>
        {import.meta.env.DEV ? (
          <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-right" />
        ) : null}

      </Provider>

  </QueryClientProvider>

 
)
