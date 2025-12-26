import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Portfolio } from './components/Portfolio';
import { Login } from './components/Admin/Login';
import { Dashboard } from './components/Admin/Dashboard';

function AppContent() {
  const { user, loading } = useAuth();
  const isAdmin = window.location.pathname.startsWith('/admin');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (isAdmin) {
    return user ? <Dashboard /> : <Login />;
  }

  return <Portfolio />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;