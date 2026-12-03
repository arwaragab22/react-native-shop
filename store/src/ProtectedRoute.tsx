import type {  ReactNode } from 'react';
import { useAppSelector } from './store/store'
import { Navigate } from 'react-router';


function ProtectedRoute({ children }:{children:ReactNode}) {
    const { isAuthenticated, authInitialized } = useAppSelector(state => state.auth);
    if (!authInitialized) return null;
    if (isAuthenticated) {
        return children
    }
  return <Navigate to="/login" replace />
}

export default ProtectedRoute