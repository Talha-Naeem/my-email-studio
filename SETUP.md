# Environment Setup Guide

This project requires environment variables to run. The `.env` file is **not committed** to GitHub for security reasons.

## Quick Start

### 1. Copy the template
```bash
cp .env.example .env
```

### 2. Configure your environment

Edit `.env` and set:
- `MY_EMAIL`: Your personal email address (for test emails)
- `RESEND_API_KEY`: Your Resend API key (or use practice mode default)
- `RESEND_BASE_URL`: API endpoint
- `SENDER_EMAIL_ADDRESS`: Verified sender address

### 3. Choose your mode

#### Practice Mode (Default, No Real Emails)
```bash
# Use defaults from .env.example
RESEND_API_KEY=re_practice
RESEND_BASE_URL=http://localhost:4000
```

Start the practice server in another terminal:
```bash
npx emulate@0.12.3 start --service resend
```

#### Production Mode (Real Emails)
```bash
# Set your real credentials in .env
RESEND_API_KEY=re_<your-actual-key>
RESEND_BASE_URL=https://api.resend.com
SENDER_EMAIL_ADDRESS=<your-verified-domain>
MY_EMAIL=<your-test-email>
```

## Environment Variables Explained

| Variable | Purpose | Example |
|----------|---------|---------|
| `MY_EMAIL` | Your personal email for testing | `naeemt970@gmail.com` |
| `RESEND_API_KEY` | API authentication key | `re_practice` or `re_...` |
| `RESEND_BASE_URL` | API endpoint | `http://localhost:4000` or `https://api.resend.com` |
| `SENDER_EMAIL_ADDRESS` | Email sender address | `onboarding@resend.dev` |

## Security Notes

- ⚠️ **Never commit `.env` to GitHub** - it contains API keys
- ✅ `.env` is listed in `.gitignore`
- ✅ Use `.env.example` as reference for teammates
- ✅ Safety guard hook blocks emails to non-test addresses
- ✅ Practice mode runs locally with fake data

## Running in Different Environments

### Local Development
```bash
# 1. Copy template
cp .env.example .env

# 2. Keep practice mode defaults or add your credentials
# 3. Start practice server (optional)
npx emulate@0.12.3 start --service resend

# 4. Run Claude Code
claude
```

### CI/CD Pipeline
Set environment variables in your CI/CD system (GitHub Actions, etc.):
```bash
export RESEND_API_KEY=re_...
export MY_EMAIL=test@example.com
export RESEND_BASE_URL=https://api.resend.com
export SENDER_EMAIL_ADDRESS=verified@domain.com
```

### Team Collaboration
1. Share `.env.example` (no secrets)
2. Each team member creates their own `.env`
3. Use same `MY_EMAIL` for consistent test behavior
4. Keep practice mode as default

## Rotating API Keys

If you suspect your API key was exposed:

1. **Invalidate the old key** in Resend dashboard
2. **Generate a new key**
3. **Update `.env`** with new `RESEND_API_KEY`
4. **Never commit `.env`** - verify `.gitignore` protects it

## Troubleshooting

**"MY_EMAIL not found"** → Check `.env` exists and is readable
**"API key invalid"** → Verify `RESEND_API_KEY` in `.env` is correct
**"Connection refused"** → For practice mode, start server: `npx emulate@0.12.3 start --service resend`
