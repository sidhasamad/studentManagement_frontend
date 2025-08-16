
// import { Provider } from "react-redux";
// import { store } from "../component/redux/store";
// import {  Route, Routes } from "react-router-dom";
// import AdminDashboard from "../pages/admin/adminDashboard";

// const AdminRoute = () => {
//   return (
//     <Provider store={store}>
//       <Routes>
//         <Route path="/admin/dashboard" element={<AdminDashboard />} />    
//       </Routes>
//     </Provider>
//   );
// };

// export default AdminRoute;
import { Routes, Route } from 'react-router-dom';
import AdminDashboard from '../pages/admin/adminDashboard';
import { Provider } from 'react-redux';
import { store } from "../component/redux/store";
import AdminLayout from '../layout/adminLayout';
import AllStudent from '../pages/admin/allStudent';
import AllCourses from '../pages/admin/allCourses';


function AdminRoute() {
  return (
    <Provider store={store}>
      <Routes>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />              // /admin
        {/* <Route path="dashboard" element={<Dashboard />} />   // /admin/dashboard */}
        <Route path="students" element={<AllStudent />} />     // /admin/students
        <Route path="courses" element={<AllCourses />} />       // /admin/courses
      </Route>
      
      {/* Redirect to admin by default */}
      {/* <Route path="/" element={<Navigate to="/admin" replace />} /> */}
    </Routes>
    </Provider>
   
  );
}
export default AdminRoute