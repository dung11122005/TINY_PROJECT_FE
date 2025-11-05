import { useEffect } from 'react';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { useAppDispatch } from '@/redux/hooks';
import { loadUserFromStorage } from '@/redux/slice/authSlice';
import LoginPage from '@/pages/auth/LoginPage';
import HomePage from './pages/home/HomePage';
import AdminLayout from './components/layout/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import UserList from './pages/admin/Users/UserList';
import ClassList from './pages/admin/Classes/ClassList';
import NotFound from '@/components/share/NotFound';
import ProtectedRoute from '@/components/share/ProtectedRoute';
import RoleList from './pages/admin/Roles/RoleList';
import StudentList from './pages/admin/Classes/Students/StudentList';

const App = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(loadUserFromStorage());
  }, [dispatch]);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomePage />,
      errorElement: <NotFound />
    },
    {
      path: "/login",
      element: <LoginPage />,
    },
    {
      path: "/admin",
      element: (
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      ),
      children: [
        {
          index: true,
          element: <Dashboard />
        },
        {
          path: "users",
          element: <UserList />
        },
        {
          path: "classrooms",
          element: <ClassList />
        },
        {
          path: "classrooms/:id/students",
          element: <StudentList />
        },
        {
          path: "roles",
          element: <RoleList />
        },
        {
          path: "reports",
          element: <div>Reports Page</div>
        },
        {
          path: "settings",
          element: <div>Settings Page</div>
        }
      ],
    }
  ]);

  return <RouterProvider router={router} />;
}

export default App;