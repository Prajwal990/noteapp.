# Note-Taking Application

This is a full-stack note-taking application built with React (TypeScript) for the frontend and Node.js (TypeScript) for the backend. Users can sign up, log in, create, and delete notes.

## Features

- User authentication via email and OTP or Google account.
- Create, view, and delete notes.
- Mobile-friendly design.
- JWT-based authorization for secure note management.

## Technology Stack

- **Frontend**: ReactJS (TypeScript)
- **Backend**: Node.js (TypeScript)
- **Database**: MySQL

## Getting Started

### Prerequisites

- Node.js (latest version)
- MySQL (latest version)
- Git

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd note-taking-app
   ```

2. Navigate to the frontend directory and install dependencies:

   ```
   cd frontend
   npm install
   ```

3. Navigate to the backend directory and install dependencies:

   ```
   cd ../backend
   npm install
   ```

4. Set up the MySQL database:

   - Create a new database for the application.
   - Update the database connection details in `backend/src/database.ts`.

### Running the Application

1. Start the backend server:

   ```
   cd backend
   npm run start
   ```

2. Start the frontend application:

   ```
   cd ../frontend
   npm start
   ```

3. Open your browser and navigate to `http://localhost:3000` to access the application.

## Usage

- **Sign Up**: Users can sign up using their email and OTP or through their Google account.
- **Login**: Users can log in using their credentials or Google account.
- **Notes Management**: After logging in, users can create, view, and delete their notes.

## Deployment

Instructions for deploying the application will be provided in the backend and frontend README files.

## Contributing

Feel free to submit issues or pull requests for any improvements or bug fixes.

## License

This project is licensed under the MIT License.