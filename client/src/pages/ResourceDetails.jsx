
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getResourceById } from "../services/api";

function ResourceDetails() {
    const { id } = useParams();

    const [resource, setResource] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        getResourceById(id)
            .then(data => {
                setResource(data.resource || data.data || data);
            })
            .catch(error => {
                setError(error.message);
            });
    }, [id]);

    if (error) {
        return <p className="error">{error}</p>;
    }

    if (!resource) {
        return <p>Loading...</p>;
    }

    return (
        <div className="container details">

            <h1>{resource.title}</h1>

            <p>
                <strong>Category:</strong> {resource.category}
            </p>

            <p>
                <strong>Description:</strong>
                {" "}{resource.description}
            </p>

            {resource.contactNumber && (
                <p>
                    <strong>Contact Number:</strong>
                    {" "}{resource.contactNumber}
                </p>
            )}

            {resource.websiteLink && (
                <p>
                    <strong>Website:</strong>{" "}
                    <a
                        href={resource.websiteLink}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {resource.websiteLink}
                    </a>
                </p>
            )}

            <Link to="/resources" className="btn">Back to Resources</Link>

        </div>
    );
}

export default ResourceDetails;
