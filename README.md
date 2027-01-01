# Krishi Prabandh

Software for Maharashtra's agricultural officers to check scheme applications, plan field visits and spot suspicious claims.

Crop-damage compensation is mostly checked by hand, which is slow and easy to cheat. Krishi Prabandh puts applications, field photos and government orders in one place, so an officer can see what needs attention first.

**National runner-up at the Pune Agri International Hackathon 2026**, with a ₹15 lakh government development grant. It is a working prototype, not a deployed government system.

## What officers can do

- Filter and sort applications, with the most urgent ranked first
- Plan the day's field visits, then approve or reject afterwards
- Take a photo in the field and attach it to an application
- Review fraud alerts
- Upload a Government Resolution PDF and get its main points
- Switch the interface between English and Marathi

There are separate views for farmers, field officers, and taluka and district officials. Farmers can also record their own crops offline with the companion Android app, [EPeekPahani](https://github.com/Shambhavi500/EPeekPahani).

## Run it

You need Python 3.11+, Node.js 18+ and a [Supabase](https://supabase.com) project.

```bash
git clone https://github.com/Shambhavi500/KRISHI-PRABANDH.git
cd KRISHI-PRABANDH
```

1. In Supabase, run `backend/supabase_migration.sql`.
2. Copy `backend/.env.example` to `backend/.env` and add your project URL and publishable key.
3. Start the backend:

   ```bash
   cd backend
   pip install -r requirements.txt
   uvicorn main:app --port 8000 --reload
   ```

4. Start the frontend in a second terminal:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

Open http://localhost:5173. Sign-in is mocked for the demo and is not secure. API docs are at http://localhost:8000/docs.

## Find your way around

| Folder | What's there |
|---|---|
| `backend/app/api/v1` | API routes |
| `backend/app/domain` | The logic for applications, insights, field staff and order parsing |
| `frontend/src/pages` | Screens, grouped by role |
| `frontend/src/features` | Applications, insights, logs and the order parser |

Built with React, Vite, FastAPI and Supabase.
