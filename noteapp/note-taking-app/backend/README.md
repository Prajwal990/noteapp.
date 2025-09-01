# Note-Taking Application Backend

## Overview
This is a full-stack note-taking application that allows users to sign up, log in, and manage their notes. The backend is built using Node.js with TypeScript and connects to a MySQL database. The application supports user authentication via email and OTP, as well as Google authentication.

## Features
- User signup and login with email and OTP
- Google account login
- Create, retrieve, and delete notes
- JWT-based authentication for secure access to note management

## Technologies Used
- Node.js
- TypeScript
- Express.js
- MySQL
- JWT for authentication

## Setup Instructions

### Prerequisites
- Node.js (latest version)
- MySQL (latest version)
- npm (Node package manager)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd note-taking-app/backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up the MySQL database:
   - Create a new database for the application.
   - Update the database connection details in `src/database.ts`.

4. Run the application:
   ```
   npm run start
   ```

### API Endpoints
- **POST /api/auth/signup**: Sign up a new user
- **POST /api/auth/login**: Log in an existing user
- **POST /api/auth/verify-otp**: Verify OTP for signup
- **GET /api/notes**: Retrieve all notes for the authenticated user
- **POST /api/notes**: Create a new note
- **DELETE /api/notes/:id**: Delete a note by ID

### Testing
- Ensure that all endpoints are working correctly using tools like Postman or curl.

## Deployment
For deployment, consider using platforms like Heroku, AWS, or DigitalOcean. Ensure that environment variables are set for production, including database connection strings and JWT secrets.

## Contributing
Feel free to submit issues or pull requests for any improvements or bug fixes.

## License
This project is licensed under the MIT License.