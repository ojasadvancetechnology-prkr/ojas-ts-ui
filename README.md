# OJAS website

## Local development

The enquiry form sends requests to the FastAPI service, which sends the email
through Resend. Start both services when testing it locally.

1. Copy `backend/.env.example` to `backend/.env` and add the three `RESEND_*`
   values. Keep this file private.
2. In one PowerShell window, start the backend:

   ```powershell
   cd backend
   py -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   uvicorn server:app --reload --port 8000
   ```

3. In another PowerShell window, start the website:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

Open `http://localhost:3000`. The frontend uses `http://localhost:8000` by
default. To use a different backend URL, create `frontend/.env.local` with
`VITE_API_BASE_URL=http://localhost:8000` (using the appropriate URL).
