Women Support & Awareness Portal – Backend

1. Project Overview

The backend of the Women Support & Awareness Portal is developed using Node.js and Express.js. It handles authentication, resource management, API requests and database operations.

MongoDB Atlas is used to store administrator details and resource information.

2. Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- dotenv
- CORS
- Postman

3. Features

- Connects the application to MongoDB Atlas.
- Provides administrator login functionality.
- Verifies administrator credentials.
- Generates JWT tokens after successful login.
- Supports adding new resources.
- Supports retrieving all resources.
- Supports retrieving individual resource details.
- Supports updating existing resources.
- Supports deleting resources.
- Provides category-based resource filtering.
- Protects administrator operations using authentication and authorization middleware.

4. Folder Structure

server/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── ResourceController.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── adminMiddleware.js
│   └── errorMiddleware.js
│
├── models/
│   ├── admin.js
│   └── resource.js
│
├── routes/
│   ├── authRoutes.js
│   └── resourceRoutes.js
│
├── scripts/
│   └── createAdmin.js
│
├── .env
├── package.json
├── server.js
└── README.md

5. Installation and Setup

Step 1: Navigate to the Server Folder

cd server

Step 2: Install Dependencies

npm install

Step 3: Configure Environment Variables

Create a ".env" file inside the server folder.

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Replace the placeholder values with your actual configuration details. Do not share or upload the ".env" file publicly.

Step 4: Start the Backend Server

npm start

If the start script is not configured, use:

node server.js

The backend will run at:

http://localhost:5000

6. Database Models

Admin Model

Stores administrator information.

- Name
- Email
- Password
- Role

Resource Model

Stores women's support and awareness information.

- Title
- Category
- Description
- Contact Number
- Website Link
- Date Added

7. API Endpoints

Method| Endpoint| Description
POST| "/api/auth/login"| Admin login
GET| "/api/resources"| Get all resources
GET| "/api/resources/:id"| Get resource by ID
POST| "/api/resources"| Add a resource
PUT| "/api/resources/:id"| Update a resource
DELETE| "/api/resources/:id"| Delete a resource

Category Filtering

GET /api/resources?category=Government%20Schemes

Search Resources

GET /api/resources?search=Women

8. Authentication and Authorization

The backend uses bcryptjs to compare administrator passwords securely.

After successful login, a JWT token is generated. Authentication middleware verifies the token, and admin middleware checks the administrator's role before allowing protected operations.

9. API Testing

Postman is used to test the backend endpoints.

The following operations are tested:

- Administrator login.
- Retrieve all resources.
- Retrieve resources by ID.
- Filter resources by category.
- Search resources.
- Add a resource.
- Update a resource.
- Delete a resource.
- Verify protected routes.

10. Database Connection

Mongoose is used to connect the backend application with MongoDB Atlas. Resource and administrator information is stored in the respective collections.

11. Error Handling

The backend includes error-handling middleware to manage validation errors, invalid resource IDs, database errors and authentication-related errors.

12. Conclusion

The backend provides the APIs and database operations required by the Women Support & Awareness Portal. It manages resource information and protects administrator operations through JWT authentication and role-based authorization.