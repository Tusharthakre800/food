import { Navigate } from 'react-router-dom';
import UserProfile from '../pages/UserProfile';
import Home from '../pages/Home';
import Saved from '../pages/Saved';
import Profile from '../pages/Profile';
import PartnerProfile from '../pages/PartnerProfile';
import CreateFoodPartner from '../create-food/CreateFoodPartner';
import OrderFood from '../pages/OrderFood';
import OrderList from '../pages/OrderList';
import Search from '../components/SearchFood';
import Policy from '../pages/PolicyPage';
import ErrorPage from '../pages/ErrorPage';
import ProtectedRoute from './ProtectedRoute';

const appRoutes = [
  {
    path: '/',
    element: <Navigate to="/user/login" replace />,
  },
  {
    path: '/user/profile',
    element: (
      <ProtectedRoute requiredRole="user">
        <UserProfile />
      </ProtectedRoute>
    ),
  },
  {
    path: '/home',
    element: (
      <ProtectedRoute requiredRole="user">
        <Home />
      </ProtectedRoute>
    ),
  },
  {
    path: '/saved',
    element: (
      <ProtectedRoute requiredRole="user">
        <Saved />
      </ProtectedRoute>
    ),
  },
  {
    path: '/partner/:id',
    element: (
      <ProtectedRoute requiredRole="user">
        <Profile />
      </ProtectedRoute>
    ),
  },
  {
    path: '/create-food',
    element: (
      <ProtectedRoute requiredRole="partner">
        <CreateFoodPartner />
      </ProtectedRoute>
    ),
  },
  {
    path: '/order-food',
    element: (
      <ProtectedRoute requiredRole="user">
        <OrderFood />
      </ProtectedRoute>
    ),
  },
  {
    path: '/partner/profile',
    element: (
      <ProtectedRoute requiredRole="partner">
        <PartnerProfile />
      </ProtectedRoute>
    ),
  },
  {
    path: '/order-list',
    element: (
      <ProtectedRoute requiredRole="user">
        <OrderList />
      </ProtectedRoute>
    ),
  },
  {
    path: '/search',
    element: (
      <ProtectedRoute requiredRole="user">
        <Search />
      </ProtectedRoute>
    ),
  },
  {
    path: '/policy',
    element: <Policy />,
  },
  {
    path: '*',
    element: <ErrorPage />,
  },
];

export default appRoutes;
