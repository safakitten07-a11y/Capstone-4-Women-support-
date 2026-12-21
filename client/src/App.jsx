
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import ResourcesList from "./pages/ResourcesList";
import ResourceDetails from "./pages/ResourceDetails";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AddEditResource from "./pages/AddEditResource";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/resources" element={<ResourcesList />} />

                <Route
                    path="/resources/:id"
                    element={<ResourceDetails />}
                />

                <Route path="/admin/login" element={<AdminLogin />} />

                <Route element={<ProtectedRoute />}>
                    <Route
                        path="/admin/dashboard"
                        element={<AdminDashboard />}
                    />

                    <Route
                        path="/admin/add"
                        element={<AddEditResource />}
                    />

                    <Route
                        path="/admin/edit/:id"
                        element={<AddEditResource />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
