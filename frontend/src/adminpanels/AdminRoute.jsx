import ProtectedRoute from '../routers/ProtectedRoute';

const AdminRoute = ({ children }) => {
    return (
        <ProtectedRoute requiredRole="admin">
            {children}
        </ProtectedRoute>
    );
};

export default AdminRoute;
