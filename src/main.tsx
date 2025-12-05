import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import './App.css'
import App from "./App.tsx";
import TimeAgo from "javascript-time-ago";  /** import the pack to compare time */
import en from "javascript-time-ago/locale/en"; /**import English lang pack */
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";/** import packs to manage server state and data cache */


TimeAgo.addDefaultLocale(en);
const queryClient = new QueryClient(); /** create queryclient object,to manage query cache, backend refresh*/

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>
);
