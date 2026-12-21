
# Hostel Management System

A MERN Stack-based Hostel Management System that helps administrators manage student information, hostel fees, and payment records.

## Features

- Dashboard with hostel statistics
- Add, view, edit, and delete student details
- Manage total and paid hostel fees
- Automatically calculate pending fees
- Search student records
- Visual charts for fee collection and pending payments
- MongoDB database integration

## Technologies Used

- Frontend: React.js, HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB
- Tools: VS Code, Postman / Thunder Client

## Project Structure

hostel-management-system/
|
|-- backend/
|   |-- models/
|   |-- routes/
|   |-- server.js
|   |-- package.json
|
|-- frontend/
|   |-- src/
|   |-- package.json
|
|-- .gitignore
|-- README.md

## Installation and Setup

### 1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Install backend dependencies

cd backend
npm install

### 3. Configure environment variables

Create a .env file inside the backend folder.

Add your MongoDB connection string and required environment variables.

Example:

MONGO_URI=your_mongodb_connection_string
PORT=5000

Use the exact environment variable name expected by your backend code.

### 4. Start the backend

npm run dev

### 5. Install frontend dependencies

Open another terminal:

cd frontend
npm install

### 6. Start the frontend

npm run dev

Open the local URL displayed by Vite in your browser.

## Application Modules

1. Dashboard Management
2. Student Management
3. Hostel Fee Management
4. Pending Fee Tracking
5. Graphical Fee Reports

## Database

MongoDB is used to store student information and hostel fee details.

## Code0 VS Code Extension Activities

Code0 was used in Visual Studio Code to understand, analyze, and improve the Hostel Management System.

### Activity 1: Project Architecture Analysis
- Used Code0 to understand the overall MERN stack architecture.
- Analyzed the connection between React frontend, Express backend, and MongoDB database.
- Identified the important frontend, backend, route, and model files.

### Activity 2: Student Registration Flow Analysis
- Used Code0 to trace the student registration process.
- Analyzed how form data is submitted from React to the Express API.
- Understood backend validation and how student details are stored using Mongoose in MongoDB.

### Activity 3: Student Registration Validation Improvement
- Used Code0 to improve student registration validation.
- Added validation for required fields and a 10-digit Indian mobile number.
- Improved input trimming and error messages.
- Updated frontend and backend validation logic.

### Independent Verification
- Successfully completed the frontend production build using `npm run build`.
- Checked backend JavaScript syntax using `node --check`.
- Reviewed the modified files and committed the changes to GitHub.

## Application Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Student Management
![Student Management](screenshots/students.png)

### Add Student
![Add Student](screenshots/add-student.png)

### Fee Management
![Fee Management](screenshots/fees.png)
# Demo Link 
https://drive.google.com/file/d/1dftfRj7bPSFSs7G2rfh-3mdx1Vx2TYR5/view?usp=sharing

#Author


**Manusha**

- GitHub Profile: [github.com/manushajalike](https://github.com/manushajalike)
- Project Repository: [Hostel Management System](https://github.com/manushajalike/hostel_managment_system)

Developed as a MERN Stack project.

