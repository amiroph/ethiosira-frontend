import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import JobDetail from "./pages/JobDetail";
import Companies from "./pages/Companies";
import CompanyDetail from "./pages/CompanyDetail";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import Contact from "./pages/Contact";
import UserDashboard from "./pages/UserDashboard";
import UserProfile from "./pages/UserProfile";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminCompanies from "./pages/admin/AdminCompanies";
import AdminJobs from "./pages/admin/AdminJobs";
import AdminBlog from "./pages/admin/AdminBlog";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminContacts from "./pages/admin/AdminContacts";

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/jobs/:slug" element={<JobDetail />} />
      <Route path="/companies" element={<Companies />} />
      <Route path="/companies/:slug" element={<CompanyDetail />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogDetail />} />
      <Route path="/contact" element={<Contact />} />

      {/* User */}
      <Route path="/dashboard" element={
        <ProtectedRoute role={["user"]}><UserDashboard /></ProtectedRoute>
      } />
      <Route path="/profile" element={
        <ProtectedRoute role={["user"]}><UserProfile /></ProtectedRoute>
      } />

      {/* Admin */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute role={["admin"]}><AdminDashboard /></ProtectedRoute>
      } />
      <Route path="/admin/companies" element={
        <ProtectedRoute role={["admin"]}><AdminCompanies /></ProtectedRoute>
      } />
      <Route path="/admin/jobs" element={
        <ProtectedRoute role={["admin"]}><AdminJobs /></ProtectedRoute>
      } />
      <Route path="/admin/blog" element={
        <ProtectedRoute role={["admin"]}><AdminBlog /></ProtectedRoute>
      } />
      <Route path="/admin/users" element={
        <ProtectedRoute role={["admin"]}><AdminUsers /></ProtectedRoute>
      } />
      <Route path="/admin/contacts" element={
        <ProtectedRoute role={["admin"]}><AdminContacts /></ProtectedRoute>
      } />
    </Routes>
  );
}

export default App;