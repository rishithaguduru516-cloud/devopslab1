# Event Registration Form

This is a simple event registration app with a frontend form and a small Express backend that saves registrations to `registrations.json`.

Requirements
- Node.js (14+)

Install and run

```cmd
cd /d c:\Users\sys\Desktop\reg-form
npm install
npm start
```

Open http://localhost:3000 in a browser and submit the form. Registrations will be appended to `registrations.json` and can be listed via `GET /api/registrations`.

Notes
- This is a minimal demo for local use. For production, replace file-based persistence with a database and add proper security.
