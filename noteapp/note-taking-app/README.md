# Note Taking Application

This is a full-stack note-taking application built with React (TypeScript) for the frontend and Node.js (TypeScript) for the backend. The application allows users to sign up, log in, create, and delete notes.

## Features

- User authentication via email and OTP or Google account.
- Create, view, and delete notes.
- Mobile-friendly design.
- JWT-based authorization for secure note management.

## Technology Stack

- **Frontend**: ReactJS (TypeScript)
- **Backend**: Node.js (TypeScript)
- **Database**: MySQL
- **Version Control**: Git

## Project Structure

```
note-taking-app
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── utils
│   │   ├── app.ts
│   │   └── database.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
├── frontend
│   ├── public
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── utils
│   │   ├── App.tsx
│   │   ├── index.tsx
│   │   └── react-app-env.d.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
├── README.md
└── docker-compose.yml
```

## Setup Instructions

### Backend

1. Navigate to the `backend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Set up the MySQL database and update the database connection details in `src/database.ts`.
4. Start the backend server:
   ```
   npm run start
   ```

### Frontend

1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the frontend application:
   ```
   npm start
   ```

## Deployment

The application can be deployed using Docker. Ensure Docker is installed and run the following command in the root directory:
```
docker-compose up
```

## Contributing

Feel free to fork the repository and submit pull requests for any improvements or features.

## License

This project is licensed under the MIT License.