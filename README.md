# Hostel Management System

A MERN Stack-based Hostel Management System developed to help hostel administrators manage student information, hostel fees, and payment records efficiently.

## Features

- Dashboard displaying hostel statistics.
- Add, view, edit, and delete student details.
- Manage total hostel fees and paid fees.
- Automatically calculate pending fees.
- Search student records.
- Graphical representation of fee collection and pending payments.
- MongoDB database integration.
- Student registration validation.

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Development Tools | Visual Studio Code, Thunder Client, Git, GitHub |
| Code Assistance | Code0 VS Code Extension |

## GitHub Repository

[Hostel Management System – GitHub Repository](https://github.com/manushajalike/hostel_managment_system)

## Project Structure

```text
hostel-management-mern/
│
├── backend/
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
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

Create a `.env` file inside the `backend` folder.

Add your MongoDB connection string and port configuration:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the example MongoDB connection string with your actual connection string. Use the environment variable names expected by your backend code.

**Important:** Do not upload your `.env` file or database credentials to GitHub.

### 4. Start the Backend

```bash
npm run dev
```

The backend server runs on port 5000.

### 5. Install Frontend Dependencies

Open another terminal and navigate to the frontend folder:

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

1. **Dashboard Management:** Displays hostel statistics and fee information.
2. **Student Management:** Allows administrators to add, view, edit, and delete student records.
3. **Hostel Fee Management:** Maintains total and paid fee details.
4. **Pending Fee Tracking:** Calculates and displays outstanding fees.
5. **Graphical Fee Reports:** Displays fee collection and pending payments through charts.

## Database

MongoDB is used to store student information and hostel fee details. Mongoose is used to define the student schema and perform database operations.

The student records include:

- Student name
- Phone number
- Course
- Room number
- Total fees
- Paid fees

Pending fees are calculated by subtracting paid fees from total fees.

## Code0 VS Code Extension Activities

Code0 was used in Visual Studio Code to understand, analyze, and improve the Hostel Management System.

### Activity 1: Project Architecture Analysis

- Analyzed the overall MERN Stack architecture using Code0.
- Understood the connection between the React frontend, Express backend, and MongoDB database.
- Identified important frontend, backend, route, and model files.
- Understood the responsibilities of different project components.

### Activity 2: Student Registration Flow Analysis

- Used Code0 to trace the complete student registration process.
- Analyzed how form data is submitted from React to the Express API.
- Understood backend validation and how student details are stored using Mongoose in MongoDB.
- Examined the flow from form submission to displaying the registered student.

### Activity 3: Student Registration Validation Improvement

- Used Code0 to improve student registration validation.
- Added validation for required fields and a 10-digit Indian mobile number.
- Improved input trimming and error messages.
- Updated frontend and backend validation logic.

### Independent Verification

- Successfully completed the frontend production build using `npm run build`.
- Checked backend JavaScript syntax using `node --check`.
- Reviewed the modified source files.
- Committed the Code0 changes to the project Git branch and pushed them to GitHub.

## Application Screenshots

### 1. Dashboard

![Dashboard](screenshots/dashboard.png)

### 2. Student Management

![Student Management](screenshots/students.png)

### 3. Add Student

![Add Student](screenshots/add-student.png)

### 4. Fee Management

![Fee Management](screenshots/fees.png)

## Author

**Manusha**

- GitHub Profile: [github.com/manushajalike](https://github.com/manushajalike)
- Project Repository: [Hostel Management System](https://github.com/manushajalike/hostel_managment_system)
-Demo Link:https://drive.google.com/file/d/1dftfRj7bPSFSs7G2rfh-3mdx1Vx2TYR5/view?usp=sharing
Developed as a MERN Stack project.
