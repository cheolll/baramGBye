import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './contexts/AuthContext.tsx';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import GlobalLoading from './components/common/GlobalLoading.tsx';
import GlobalError from './components/common/GlobalError.tsx';
import { queryClient } from './lib/queryClient.ts';
import { ErrorProvider } from './contexts/ErrorContext.tsx';



createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <ErrorProvider>
                <AuthProvider>
                    <HashRouter>
                        <App />
                    </HashRouter>
                </AuthProvider>

                <GlobalLoading />
                <GlobalError />
            </ErrorProvider>
        </QueryClientProvider>
    </StrictMode>
);


// createRoot(document.getElementById('root')!).render(
//     <StrictMode>
//         <QueryClientProvider client={queryClient}>
//             <ErrorProvider>
//                 <AuthProvider>
//                     <BrowserRouter>
//                         <App />
//                     </BrowserRouter>
//                 </AuthProvider>

//                 <GlobalLoading />
//                 <GlobalError />
//             </ErrorProvider>
//         </QueryClientProvider>
//     </StrictMode>
// );
