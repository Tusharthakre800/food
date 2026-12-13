import UserLogin from '../pages/UserLogin';
import UserRegister from '../pages/UserRegister';
import PartnerLogin from '../pages/PartnerLogin';
import PartnerRegister from '../pages/PartnerRegister';
import ForgotPassword from '../pages/ForgotPassword';
import ResetPassword from '../pages/ResetPassword';
import PartnerForgotPassword from '../pages/PartnerForgotPassword';
import PartnerResetPassword from '../pages/PartnerResetPassword';

const authRoutes = [
  {
    path: '/user/login',
    element: <UserLogin />,
  },
  {
    path: '/user/register',
    element: <UserRegister />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPassword />,
  },
  {
    path: '/reset-password/:token',
    element: <ResetPassword />,
  },
  {
    path: '/partner/login',
    element: <PartnerLogin />,
  },
  {
    path: '/partner/register',
    element: <PartnerRegister />,
  },
  {
    path: '/partner/forgot-password',
    element: <PartnerForgotPassword />,
  },
  {
    path: '/partner/reset-password/:token',
    element: <PartnerResetPassword />,
  },
];

export default authRoutes;
