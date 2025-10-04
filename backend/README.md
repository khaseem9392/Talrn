# Backend - Talrn Clone (OTP Service)

## Setup
1. Copy `.env.example` to `.env` and fill `EMAIL_USER` and `EMAIL_PASS`.
   - For Gmail use an App Password (recommended).
2. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Run server:
   ```bash
   npm start
   # or for dev with nodemon:
   npm run dev
   ```

## API
- POST /send-otp  -> { email }
- POST /verify-otp -> { email, otp }

OTP expires in 5 minutes (in-memory store).
