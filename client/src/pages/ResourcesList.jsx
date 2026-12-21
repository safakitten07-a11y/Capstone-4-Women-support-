
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getResources } from "../services/api";
import ResourceCard from "../components/ResourceCard";

function ResourcesList() {

    const [resources, setResources] = useState([]);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");

    const [searchParams, setSearchParams] = useSearchParams();

    const category = searchParams.get("category") || "";

    useEffect(() => {

        getResources(search, category)
            .then(data => {

                const resourceList = Array.isArray(data)
                    ? data
                    : data.resources || data.data || [];

                setResources(resourceList);
                setError("");

            })
            .catch(error => {
                setError(error.message);
            });

    }, [search, category]);

    const handleCategoryChange = (e) => {

        const value = e.target.value;

        if (value) {
            setSearchParams({ category: value });
        } else {
            setSearchParams({});
        }

    };

    return (

        <div className="container">

            <h1>Available Resources</h1>

            <p className="resource-description">
                Find useful information, support services and resources.
            </p>

            <div className="filters">

                <input
                    type="text"
                    placeholder="Search resources..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    value={category}
                    onChange={handleCategoryChange}
                >

                    <option value="">All Categories</option>

                    <option value="Women's Rights">
                        Women's Rights
                    </option>

                    <option value="Government Schemes">
                        Government Schemes
                    </option>

                    <option value="Helplines">
                        Helplines
                    </option>

                    <option value="Support Organizations">
                        Support Organizations
                    </option>

                </select>

            </div>

            {error && <p className="error">{error}</p>}

            <div className="resource-list">

                {resources.length > 0 ? (

                    resources.map(resource => (

                        <ResourceCard
                            key={resource._id}
                            resource={resource}
                        />

                    ))

                ) : (

                    !error && <p>No resources found.</p>

                )}

            </div>

        </div>

    );

}

export default ResourcesList;
