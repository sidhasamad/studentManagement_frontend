import { Outlet } from 'react-router-dom';
import AdminSidebar from '../component/admin/adminSidebar';

const AdminLayout = () => {
  return (
    <div className="flex h-screen">
      <AdminSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-6 bg-gray-50">
          {/* This will render nested routes */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;