
🧩 Folder structure (in your mind)
full-stack/
  backend/
  frontend/

2️⃣ Commands you should be able to type without thinking
🔹 Backend (from backend folder)
npm install           # only if fresh clone
npm run dev           # start backend

🔹 Frontend (from frontend folder)
npm install           # only if fresh clone
npm run dev           # start frontend

🔹 Git (from root: full-stack)
git status
git add .
git commit -m "message"
git push


If they ask for branches:

git checkout -b feature-name   # create + switch
git checkout main              # go back
git merge feature-name         # merge into main

3️⃣ Minimum features you should be ready to explain

You already have (or almost have):

✅ Backend with Express

✅ MongoDB connection via Mongoose

✅ One model: e.g. Item

✅ Routes:

GET /api/items

POST /api/items

(maybe DELETE /api/items/:id)

✅ Frontend React page that:

Shows list from backend

Can add new item

(Maybe delete item)

Be ready to say things like:

“Frontend calls backend using Axios.”

“Backend talks to MongoDB using Mongoose.”

“Data flows: React → Express route → Mongo model → MongoDB.”

That alone is enough to impress in a practical exam.

4️⃣ Super tiny README you can put on GitHub

Create README.md in root and paste:

# Full Stack Exam Project

- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Database:** MongoDB with Mongoose

## Setup

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend
cd ../frontend
npm install
npm run dev


Backend runs on http://localhost:5000
Frontend runs on http://localhost:5173


---

## 5️⃣ Final quick self-check tonight

Just once, do this in order:

1. Open terminal 1 → `cd backend` → `npm run dev`
2. Open terminal 2 → `cd frontend` → `npm run dev`
3. Open browser:
   - `http://localhost:5173` → frontend working
   - Try adding item → appears in list
   - (Optional) check `http://localhost:5000/api/items` → raw JSON

