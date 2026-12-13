import AdminLogin from '../adminpanels/AdminLogin';
import Adminhome from '../adminpanels/Adminhome';
import AdminRoute from '../adminpanels/AdminRoute';
import AdminTotalUser from '../adminpanels/AdminTotalUser';
import AdminTotalFoodpartner from '../adminpanels/AdminTotalFoodpartner';
import AdminAllOrder from '../adminpanels/AdminAllOrder';
import AdminAllComment from '../adminpanels/AdminAllComment';

const adminRoutes = [
  {
    path: '/admin/login',
    element: <AdminLogin />,
  },
  {
    path: '/admin/dashboard',
    element: (
      <AdminRoute>
        <Adminhome />
      </AdminRoute>
    ),
  },
  {
    path: '/admin/users',
    element: (
      <AdminRoute>
        <AdminTotalUser />
      </AdminRoute>
    ),
  },
  {
    path: '/admin/partners',
    element: (
      <AdminRoute>
        <AdminTotalFoodpartner />
      </AdminRoute>
    ),
  },
  {
    path: '/admin/orders',
    element: (
      <AdminRoute>
        <AdminAllOrder />
      </AdminRoute>
    ),
  },
  {
    path: '/admin/comments',
    element: (
      <AdminRoute>
        <AdminAllComment />
      </AdminRoute>
    ),
  },
];

export default adminRoutes;
