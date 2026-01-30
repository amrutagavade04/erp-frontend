// import CreateAssignment from "./Pages/CreateAssignment";
import { Route, Routes } from "react-router-dom";
import Createlecture from "./Pages/Createlecture";
import CreateAssignment from "./Pages/Createssignments";
import MarkAttendance from "./Pages/Markattendance";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import Login from "./Pages/Login";
import Assignments from "./Pages/Assignments";
import Attendance from "./Pages/Attendence";
import Lectures from "./Pages/Lecture";
import TeacherDashboard from "./Pages/TeacherDashboardpage";
import ProtectedRoute from "./Components/ProtectedRoutes";
import Layout from "./Components/Layout";
import ViewAttendance from "./Pages/ViewAttendence";
import TeacherAssignments from "./Pages/TeacherAssignment";
import AdminStudents from "./Pages/AdminStudents";
import AdminTeachers from "./Pages/AdminTeacher";
import AdminBatches from "./Pages/AdminBatches";
import AdminAssignments from "./Pages/AdminAssignment";
import AdminAttendance from "./Pages/AdminAttendence";



function App() {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Login />} />

      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <Layout>
              <Routes>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="assignments" element={<Assignments />} />
                <Route path="attendance" element={<Attendance />} />
                <Route path="lectures" element={<Lectures />} />


                {/* Teacher */}


                {/* Teacher Routes */}
                <Route path="teacher-dashboard" element={<TeacherDashboard />} />
                <Route path="create-assignment" element={<CreateAssignment />} />
                <Route path="create-lecture" element={<Createlecture />} />
                <Route path="mark-attendance" element={<MarkAttendance />} />
                <Route path="/view-attendance" element={<ViewAttendance />} />
                <Route path="teacher/assignments" element={<TeacherAssignments />} />
                <Route path="admin/students" element={<AdminStudents />} />
                <Route path="admin/teachers" element={<AdminTeachers />} />
                <Route path="admin/batches" element={<AdminBatches />} />
                <Route path="admin/assignments" element={<AdminAssignments />} />
                <Route path="admin/attendance" element={<AdminAttendance />} />






              </Routes>

            </Layout>

          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
export default App;
