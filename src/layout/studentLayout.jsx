import { Outlet } from 'react-router-dom';
import StudentSidebar from '../component/student/studentSidebar';

const StudentLayout = () => {
  return (
    <div className="flex h-screen">
      <StudentSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-6 bg-gray-50">
          {/* This will render nested routes */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default StudentLayout;