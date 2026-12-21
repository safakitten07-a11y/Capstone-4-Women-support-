
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    addResource,
    getResourceById,
    updateResource
} from "../services/api";
import { useAuth } from "../services/AuthContext";

function AddEditResource() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { token } = useAuth();

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [websiteLink, setWebsiteLink] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        if (id) {
            getResourceById(id)
                .then(data => {
                    const resource = data.resource || data.data || data;

                    setTitle(resource.title || "");
                    setCategory(resource.category || "");
                    setDescription(resource.description || "");
                    setContactNumber(resource.contactNumber || "");
                    setWebsiteLink(resource.websiteLink || "");
                })
                .catch(error => {
                    setError(error.message);
                });
        }
    }, [id]);

    const handleSubmit = (e) => {
        e.preventDefault();

        setError("");

        const resource = {
            title,
            category,
            description,
            contactNumber,
            websiteLink
        };

        if (id) {
            updateResource(id, resource, token)
                .then(() => {
                    navigate("/admin/dashboard");
                })
                .catch(error => {
                    setError(error.message);
                });
        } else {
            addResource(resource, token)
                .then(() => {
                    navigate("/admin/dashboard");
                })
                .catch(error => {
                    setError(error.message);
                });
        }
    };

    return (
        <div className="form-container">
            <h1>{id ? "Edit Resource" : "Add Resource"}</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Resource Title"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                />

                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    required
                >
                    <option value="">Select Category</option>
                    <option value="Women's Rights">Women's Rights</option>
                    <option value="Government Schemes">Government Schemes</option>
                    <option value="Helplines">Helplines</option>
                    <option value="Support Organizations">
                        Support Organizations
                    </option>
                </select>

                <textarea
                    placeholder="Description (minimum 20 characters)"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    minLength="20"
                    required
                />

                <input
                    type="text"
                    placeholder="Contact Number (Optional)"
                    value={contactNumber}
                    onChange={e => setContactNumber(e.target.value)}
                />

                <input
                    type="url"
                    placeholder="Website Link (Optional)"
                    value={websiteLink}
                    onChange={e => setWebsiteLink(e.target.value)}
                />

                {error && <p className="error">{error}</p>}

                <button type="submit">
                    {id ? "Update Resource" : "Add Resource"}
                </button>
            </form>
        </div>
    );
}

export default AddEditResource;
