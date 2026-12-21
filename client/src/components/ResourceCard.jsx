
import { Link } from "react-router-dom";

function ResourceCard({ resource }) {
    return (
        <div className="resource-card">
            <h3>{resource.title}</h3>

            <p className="category">{resource.category}</p>

            <p>{resource.description}</p>

            <Link to={`/resources/${resource._id}`}>
                View Details
            </Link>
        </div>
    );
}

export default ResourceCard;
