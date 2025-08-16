import { Provider } from "react-redux";
import { store } from "../component/redux/store";
import { Route, Routes } from "react-router-dom";
import StudentLayout from "../layout/studentLayout";
import StudentDashboard from "../pages/student/dashboard";
import Courses from "../pages/student/courses";

const StudentRoute = () => {
  return (
    <Provider store={store}>
      <Routes>
        <Route path="/layout" element={<StudentLayout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="courses" element={<Courses />} />
        </Route>
      </Routes>
    </Provider>
  );
};

export default StudentRoute;
