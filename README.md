# Hostel Management System

A MERN Stack-based Hostel Management System that helps administrators manage student information, hostel fees, and payment records efficiently.

## Features

- Dashboard with hostel statistics.
- Add, view, edit, and delete student details.
- Manage total and paid hostel fees.
- Automatically calculate pending fees.
- Search student records.
- Visual charts for fee collection and pending payments.
- MongoDB database integration.

## Technologies Used

- **Frontend:** React.js, HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Tools:** Visual Studio Code, Postman / Thunder Client, Git, GitHub

## Project Repository

GitHub: https://github.com/manushajalike/hostel_managment_system

## Project Structure

```text
hostel-management-system/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── screenshots/
│   ├── dashboard.png
│   ├── students.png
│   ├── add-student.png
│   └── fees.png
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/manushajalike/hostel_managment_system.git
cd hostel_managment_system
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder.

Add your MongoDB connection string and port configuration.

Example:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Use the exact environment variable names expected by the backend application. Do not upload your `.env` file to GitHub.

### 4. Start the Backend

```bash
npm run dev
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Application Modules

1. Dashboard Management
2. Student Management
3. Hostel Fee Management
4. Pending Fee Tracking
5. Graphical Fee Reports

## Database

MongoDB is used to store student information and hostel fee details. Mongoose is used to define the student schema and interact with the database.

## Code0 VS Code Extension Activities

Code0 was used in Visual Studio Code to understand, analyze, and improve the Hostel Management System.

### Activity 1: Project Architecture Analysis

- Used Code0 to understand the overall MERN stack architecture.
- Analyzed the connection between React frontend, Express backend, and MongoDB database.
- Identified important frontend, backend, route, and model files.
- Understood the responsibilities of different project components.

### Activity 2: Student Registration Flow Analysis

- Used Code0 to trace the student registration process.
- Analyzed how form data is submitted from React to the Express API.
- Understood backend validation and how student details are stored using Mongoose in MongoDB.
- Examined the complete flow from form submission to displaying the registered student.

### Activity 3: Student Registration Validation Improvement

- Used Code0 to improve student registration validation.
- Added validation for required fields and a 10-digit Indian mobile number.
- Improved input trimming and error messages.
- Updated frontend and backend validation logic.

### Independent Verification

- Successfully completed the frontend production build using `npm run build`.
- Checked backend JavaScript syntax using `node --check`.
- Reviewed the modified source files.
- Committed and pushed the Code0 changes to GitHub.

## Application Screenshots

### Dashboard

![Hostel Management Dashboard](screenshots/dashboard.png)

### Student Management

![Student Management](screenshots/students.png)

### Add Student

![Add Student](screenshots/add-student.png)

### Fee Management

![Fee Management](screenshots/fees.png)

## Author

Developed as a MERN Stack project.
Manusha
https://github.com/manushajalike/hostel_managment_system
