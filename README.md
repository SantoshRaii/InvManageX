
# Fullstack Developer Assignment- Backend 

This repository contains the **backend (Node.js + Express + MySQL/Postgres)** implementation for the assignment.

✅ User CRUD (with encrypted password)  
✅ Category CRUD  
✅ Product CRUD  
✅ Bulk Upload (no timeout)  
✅ CSV/XLSX Report Download  
✅ Server-side pagination, sorting, search  

---

## 📦 Tech Stack
- Node.js
- Express.js
- MySQL / PostgreSQL (use `.env`)
- Sequelize / Knex / Prisma (your implementation)
- JWT Auth
- Multer for file uploads

---

## 🚀 How to Run

```bash
npm install
cp .env.example .env
npm run dev
```

Database setup:

```bash
npx sequelize db:create
npx sequelize db:migrate
```

---

## 🧪 Test APIs via CURL
See `curls.txt` file for all API calls.

---

## 📁 Files Included
- `curls.txt` → all API requests
- `README.md` → setup & docs
- `postman_collection.json` → <pending, if required>

---

## 📞 Contact
If any clarification is required during evaluation, reach out — happy to help. 🚀
