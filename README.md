**Project Title** 
SYDO


**Description**

A web-based to-do list application designed to help users manage their daily tasks more efficiently and securely. 
The application features a user authentication system and structured data storage within a database. Each user can create, view, and manage their own to-do lists privately.


**Technologies Used**

- Frontend: React.js

- Backend: Node.js, Express.js

- Database: MySQL

- Authentication: JWT (JSON Web Token)


**Features**

✅ Task Management
Add, modify, and delete tasks as needed.

📅 Deadlines & Descriptions
Each task can be assigned a deadline and additional description for better organization.

🔐 User Authentication
Users must register and log in to access and manage their tasks. This ensures the privacy and security of each user's data.

💾 Database Storage
All data is securely stored in the database and can only be accessed by the authorized user.


# Setup Instructions

# 1. Clone the repository
git clone https://github.com/biasrn/sydo.git
cd sydo

# 2. Install dependencies backend
cd backend
npm install

# 3. Install dependencies frontend
cd ../frontend
npm install

# 3. Edit the configuration file for the backend
DB_HOST=localhost
DB_USER=root
DB_PASS=""
DB_NAME=db_sydo
JWT_SECRET=SYD0

# 4. Run the backend server
cd ../backend
node server.js

# 5. Run the frontend server
cd ../frontend
npm start

# 6. Application access
Open a browser and visit http://localhost:3000


🧠 AI Support

This project utilizes AI assistance during development to generate clean, efficient, and best-practice code. AI tools are also used to optimize performance and improve the overall structure of the application. While the app itself does not include AI features for end users, AI plays a supportive role in enhancing the development process.
