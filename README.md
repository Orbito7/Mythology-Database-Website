# Mythology DB Website

## How to Run the Project

Make sure to create a .env file following the .env.example files structure.

You must use three terminals, run in this exact order.

### Terminal 1 — Start the Backend

Run this in the project root folder:

npm install
npm start

Expected output:
Connection pool started
Server running at http://localhost:3000

### Terminal 2 — Start the Oracle DB Tunnel (Mac)

Run this in the project root folder:

sh ./scripts/mac/db-tunnel.sh

Expected output:
Opening tunnel on port 1522...
Tunnel active

Leave this terminal open.

### Terminal 3 — Start the Frontend (React + Vite)

Go to the frontend folder:

cd Frontend
npm install
npm run dev

The frontend will run at:
http://localhost:5173/

## Resetting the Database

To reinitialize the database, Re-run initdb.sql

This restores all starter sample data.

## Backend Endpoint Summary

Insert: POST /api/insert <br>
Update: PUT /api/update <br>
Delete: DELETE /api/delete <br>
Selection: GET /api/selection <br>
Projection: GET /api/projection <br>
Join: GET /api/join <br>
Group By: GET /api/groupby <br>
Having: GET /api/having <br>
Nested Aggregation: GET /api/nestedagg <br>
Division: GET /api/division

All logic is implemented in src/controllers/queriesController.js
