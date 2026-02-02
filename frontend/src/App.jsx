import { Routes, Route } from "react-router-dom"; 
import Login from "./Login"; 
import AdminRoute from "./AdminRoute"; 
import ProtectedRoute from "./ProtectedRoute"; 
<Routes> 
<Route path="/login" element={<Login />} /> 
<Route 
path="/user/home" 
element={ 
<ProtectedRoute> 
<UserHome /> 
</ProtectedRoute> 
} 
/> 
<Route 
path="/admin/dashboard" 
element={ 
<AdminRoute> 
<AdminDashboard /> 
</AdminRoute> 
} 
/> 
</Routes>