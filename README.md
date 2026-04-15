# deknek_auth_app

### Description
This project is a full-stack authentication system that allows users to sign up and log in using email and password or Google accounts. It features a secure backend that synchronizes user data with a database and tracks system activity through a dedicated logging service.

### Live Links
- Frontend: [https://deknek-auth.vercel.app](https://deknek-auth.vercel.app)
- Backend: [https://deknek-auth.onrender.com](https://deknek-auth.onrender.com)

### Tech Stack
- Frontend: React, Firebase Client SDK, CSS
- Backend: Node.js, Express, Firebase Admin SDK
- Database: Google Firestore

### Authentication Process
The authentication logic follows these steps:
1. The user logs in on the client side using their email and password or via Google.
2. The Firebase Client SDK processes the login and returns a JSON Web Token (JWT) upon success.
3. This JWT is stored in the client and included in the Authorization header for all requests to the backend.
4. The backend server receives the token and uses the Firebase Admin SDK to verify its signature and expiration.
5. Once verified, the server extracts the user's unique ID (UID) and proceeds with the requested operation, such as syncing profile data to Firestore.

### Error Logging
The system is configured to log events to the database in the following scenarios:
- Authentication failures (e.g., incorrect passwords or email not found).
- Signup failures (e.g., email already in use).
- Server-side errors during database synchronization or data retrieval.
- Unauthorized access attempts to protected routes.

### API Endpoints

#### Sync User Data
**POST /api/users/sync**  
Updates or creates a user profile in the database after a successful login.

**Request Body:**
```json
{
  "uid": "user_id_string",
  "name": "User Name",
  "email": "user@example.com",
  "photoUrl": "https://example.com/photo.jpg"
}
```

**Response Body:**
```json
{
  "success": true,
  "user": {
    "uid": "user_id_string",
    "name": "User Name",
    "email": "user@example.com",
    "photoUrl": "https://example.com/photo.jpg"
  }
}
```

#### Get Current User
**GET /api/users/me**  
Retrieves the profile of the currently authenticated user.

**Response Body:**
```json
{
  "user": {
    "uid": "user_id_string",
    "name": "User Name",
    "email": "user@example.com",
    "photoUrl": "https://example.com/photo.jpg"
  }
}
```

#### Get All Users
**GET /api/users**  
Returns a list of all registered users in the system.

**Response Body:**
```json
{
  "users": [
    {
      "uid": "user_1",
      "name": "Name 1",
      "email": "email1@example.com"
    },
    {
      "uid": "user_2",
      "name": "Name 2",
      "email": "email2@example.com"
    }
  ]
}
```

#### Get Activity Logs
**GET /api/logs**  
Retrieves the most recent system activity logs.

**Response Body:**
```json
{
  "logs": [
    {
      "id": "log_id",
      "eventType": "AUTH_FAILURE",
      "email": "user@example.com",
      "detail": "Invalid password",
      "timestamp": "2024-04-16T00:00:00Z"
    }
  ]
}
```

#### Public Security Log
**POST /api/logs/public**  
Allows the client to report security events that occur before a user is signed in.

**Request Body:**
```json
{
  "eventType": "AUTH_FAILURE",
  "email": "user@example.com",
  "detail": "auth/invalid-credential"
}
```

**Response Body:**
```json
{
  "success": true
}
```

#### Health Check
**GET /health**  
Checks the operational status of the server.

**Response Body:**
```json
{
  "status": "ok",
  "uptime": 120.5,
  "timestamp": "2024-04-16T00:00:00Z"
}
```

### Setup
1. Clone the repository.
2. Install dependencies by running npm install in both the client and server directories.
3. Configure authentication and database credentials in the .env files located in both directories.
4. Start the development environment using npm start in the client folder and npm run dev in the server folder.
