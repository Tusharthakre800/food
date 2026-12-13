import { useRoutes } from 'react-router-dom';
import adminRoutes from './adminRoutes';
import authRoutes from './authRoutes';
import appRoutes from './appRoutes';

function AppRouter() {
  return useRoutes([
    ...adminRoutes,
    ...authRoutes,
    ...appRoutes,
  ]);
}

export default AppRouter;
