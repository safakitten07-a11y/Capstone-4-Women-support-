
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getResources, deleteResource } from "../services/api";
import { useAuth } from "../services/AuthContext";

function AdminDashboard() {
    const [resources, setResources] = useState([]);
    const [error, setError] = useState("");

    const { token, logout } = useAuth();
    const navigate = useNavigate();

    const fetchResources = () => {
        getResources()
            .then(data => {
                const resourceList = Array.isArray(data)
                    ? data
                    : data.resources || data.data || [];

                setResources(resourceList);
            })
            .catch(error => {
                setError(error.message);
            });
    };

    useEffect(() => {
        fetchResources();
    }, []);

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this resource?"
        );

        if (confirmDelete) {
            deleteResource(id, token)
                .then(() => {
                    fetchResources();
                })
                .catch(error => {
                    setError(error.message);
                });
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/admin/login");
    };

    return (
        <div className="container">
            <h1>Admin Dashboard</h1>

            <button onClick={handleLogout}>Logout</button>

            <Link to="/admin/add" className="btn">
                Add New Resource
            </Link>

            {error && <p className="error">{error}</p>}

            <div className="resource-list">
                {resources.map(resource => (
                    <div className="resource-card" key={resource._id}>
                        <h3>{resource.title}</h3>

                        <p>{resource.category}</p>

                        <Link to={`/admin/edit/${resource._id}`}>
                            <button>Edit</button>
                        </Link>

                        <button
                            onClick={() => handleDelete(resource._id)}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AdminDashboard;
