Women Support & Awareness Portal – Frontend

1. Project Overview

The frontend of the Women Support & Awareness Portal is developed using React.js. It provides a user-friendly interface to explore information about women's rights, government schemes, helplines and support organizations.

Users can browse resources, search for information and filter resources by category. Administrators can log in to manage the available resources.

2. Technologies Used

- React.js
- HTML
- CSS
- JavaScript
- React Router DOM
- Fetch API

3. Features

Public User Features

- View the home page.
- Browse available resources.
- Search for resources.
- Filter resources by category.
- View complete resource details.
- Access official website links.

Admin Features

- Admin login.
- View resources in the dashboard.
- Add new resources.
- Edit existing resources.
- Delete resources.
- Access protected admin operations using JWT authentication.

4. Folder Structure

client/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── package.json
└── README.md

5. Installation and Setup

Step 1: Navigate to the Client Folder

cd client

Step 2: Install Dependencies

npm install

Step 3: Configure Environment Variables

Create a ".env" file in the client folder.

VITE_API_URL=http://localhost:5000/api

Use the environment variable name expected by your API service.

Step 4: Start the Frontend

npm run dev

The application will run at the local URL displayed in the terminal, usually:

http://localhost:5173

6. Application Pages

- Home Page
- Resources Page
- Resource Details Page
- Admin Login Page
- Admin Dashboard
- Add Resource Page
- Edit Resource Page

7. API Communication

The frontend communicates with the backend through REST APIs using Fetch API and async/await.

Public users can access resource information, while administrator operations require valid authentication.

8. Authentication

JWT authentication is used for administrator access. The authentication context manages the login state and provides the token for protected API requests.

9. Running the Application

Make sure the backend server is running before using the frontend application.

npm run dev

10. Conclusion

The frontend provides a simple and responsive interface that helps users access women's support information and allows administrators to manage resources.

Main project folder-la README.md create panni project introduction, objectives and technologies used added.

Women Support & Awareness Portal is a MERN Stack capstone project that provides information about women's rights, government schemes, helplines and support organizations with secure admin resource management.