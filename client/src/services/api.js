
const API_URL = "http://localhost:5000/api";

// Get all resources
export const getResources = (search = "", category = "") => {
    return fetch(
        `${API_URL}/resources?search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`
    )
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to get resources");
        }

        return response.json();
    });
};

// Get resource by ID
export const getResourceById = (id) => {
    return fetch(`${API_URL}/resources/${id}`)
    .then(response => {
        if (!response.ok) {
            throw new Error("Resource not found");
        }

        return response.json();
    });
};

// Admin login
export const adminLogin = (email, password) => {
    return fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Invalid email or password");
        }

        return response.json();
    });
};

// Add resource
export const addResource = (resource, token) => {
    return fetch(`${API_URL}/resources`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(resource)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to add resource");
        }

        return response.json();
    });
};

// Update resource
export const updateResource = (id, resource, token) => {
    return fetch(`${API_URL}/resources/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(resource)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to update resource");
        }

        return response.json();
    });
};

// Delete resource
export const deleteResource = (id, token) => {
    return fetch(`${API_URL}/resources/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to delete resource");
        }

        return response.json();
    });
};
