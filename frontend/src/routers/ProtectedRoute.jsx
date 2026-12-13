import { useEffect, useState } from 'react';
import axios from 'axios';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

const sessionEndpoints = {
  user: '/api/auth/user/session',
  partner: '/api/auth/food-partner/session',
  admin: '/api/auth/admin/session',
};

const loginPaths = {
  user: '/user/login',
  partner: '/partner/login',
  admin: '/admin/login',
};

function ProtectedRoute({ requiredRole, children }) {
  const location = useLocation();
  const [status, setStatus] = useState('checking');
  const token = localStorage.getItem('token');

  useEffect(() => {
    let active = true;

    if (!token) {
      return () => {
        active = false;
      };
    }

    axios.get(
      `${import.meta.env.VITE_BASE_URL}${sessionEndpoints[requiredRole]}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then(() => {
        if (active) setStatus('authenticated');
      })
      .catch(() => {
        if (active) setStatus('unauthenticated');
      });

    return () => {
      active = false;
    };
  }, [requiredRole, token]);

  if (!token) {
    return (
      <Navigate
        to={loginPaths[requiredRole]}
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  if (status === 'checking') {
    return null;
  }

  if (status === 'unauthenticated') {
    return (
      <Navigate
        to={loginPaths[requiredRole]}
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return children ? children : <Outlet />;
}

export default ProtectedRoute;
