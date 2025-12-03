🚀 Full Stack MERN App

This project is a simple full-stack CRUD application built during the exam.
It demonstrates:

React frontend (Vite)

Node.js + Express backend

MongoDB database using Mongoose

REST API communication between frontend and backend

📁 Project Structure
full-stack/
 ┣ backend/    → Express + MongoDB + Mongoose
 ┗ frontend/   → Vite + React

🛠 Tech Stack
Layer	Technology
Frontend	React + Vite + Axios
Backend	Node.js + Express.js
Database	MongoDB + Mongoose
Tools	Nodemon, Git, npm
⚙️ Setup & Installation
1️⃣ Clone Repo (for teammates)
git clone <repo-url>
cd full-stack

2️⃣ Backend Setup
cd backend
npm install
npm run dev


Backend default URL:
👉 http://localhost:5000

3️⃣ Frontend Setup
cd ../frontend
npm install
npm run dev


Frontend default URL:
👉 http://localhost:5173

🔗 API Endpoints
Method	Endpoint	Description
GET	/api/items	Fetch all items
POST	/api/items	Add new item
DELETE	/api/items/:id	Delete item
(Optional) PUT	/api/items/:id	Update item
🧠 How It Works (Short Explanation for Viva)

User interacts with the React UI.

React sends requests to the backend using Axios.

The Express server receives requests and interacts with MongoDB using Mongoose.

MongoDB stores the data and responds back → backend → frontend → UI update.

🧪 Testing

Test backend in browser or Postman:

GET http://localhost:5000/api/items


If you see JSON → backend works.

Frontend should show items and allow adding/deleting.

🛑 .gitignore (Important for Exam)

Project ignores:

node_modules
.env
dist


So repo stays clean.

👥 Team Workflow (If group project)
git checkout -b feature-<name>  # create branch
git add .
git commit -m "feature added"
git push --set-upstream origin feature-<name>


To merge into main:

Create Pull Request (PR)

Review

Merge

🧾 Environment Variables (backend/.env)
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/examdb

✔️ Final Exam Checklist
Task	Status
Frontend runs	✅
Backend runs	✅
MongoDB connected	✅
CRUD working	✅
GitHub repo ready	✅
README clear	✅