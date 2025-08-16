import { Layout, Menu } from 'antd';
import { Home, Users, BookOpen, Bell, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const { Sider } = Layout;

const StudentSidebar = () => {
  const navigate = useNavigate();

  const menuItems = [

    {
      icon: <BookOpen size={18} />,
      label: 'All Courses',
      onClick: () => navigate('/courses')
    },
    {
      icon: <Users size={18} />,
      label: 'Leave request',
      onClick: () => navigate('/student/leave')
    },
    {
      icon: <Bell size={18} />,
      label: 'Notifications',
      onClick: () => navigate('/student/notifications')
    },
    {
      icon: <LogOut size={18} />,
      label: 'Logout',
      onClick: () => navigate('/login')
    }
  ];

  return (
    <Sider width={250} theme="light" className="h-screen shadow-lg">
      <div className="p-4 h-full flex flex-col">
        <h2 className="text-xl font-bold mb-6 px-4">Student</h2>
        <Menu
          mode="inline"
          items={menuItems}
          className="border-r-0 flex-1"
        />
      </div>
    </Sider>
  );
};

export default StudentSidebar;
