# Airlines Travel Agency - Email Studio

A structured email marketing studio for planning, writing, and safely sending email campaigns to promote flights, vacation packages, travel deals, and loyalty programs.

## Quick Start

1. **[Set up your environment](./SETUP.md)** - Configure `.env` with your credentials
2. **Review the brand voice** - See `brand/voice.md` for tone and messaging guidelines
3. **Start creating campaigns** - Use the `campaigns/` folder structure

## Project Structure

```
├── brand/              # Brand voice guidelines and tone
├── campaigns/          # Email campaigns (each with plan, emails, groups)
├── leads/              # Practice customer data (.csv, all @example.com)
├── notes/              # Working documentation
├── scripts/            # Automation scripts (review.mjs, etc.)
├── review/             # Review schemas and findings
├── .claude/            # Claude Code configuration
│   ├── rules/          # Path-based rules
│   ├── skills/         # Custom commands
│   └── hooks/          # Safety guards and automation
├── SETUP.md            # Environment setup guide
└── CLAUDE.md           # Claude Code instructions
```

## Safety First

✅ **Practice mode** - Run locally with fake data (default)
✅ **Safety guard** - Blocks emails to non-test addresses
✅ **Test-only sending** - Only @resend.dev or your MY_EMAIL address
✅ **No real data leaks** - All practice emails end in @example.com
❌ **Never commit secrets** - .env is in .gitignore

## Available Commands

### Campaign Management
- `/marketing:campaign-plan` - Structure a new campaign
- `/marketing:email-sequence` - Write email sequences
- `/personalize` - Create group-specific email versions

### Review & Testing
- `/marketing:brand-review` - Review campaigns for brand alignment
- `node scripts/review.mjs <campaign>` - Automated validation

## Running in Different Environments

### Local (Practice Mode)
```bash
# 1. Setup environment
cp .env.example .env

# 2. Start practice server (optional, in separate terminal)
npx emulate@0.12.3 start --service resend

# 3. Run Claude Code
claude
```

### Production
Set `RESEND_API_KEY`, `SENDER_EMAIL_ADDRESS`, and `RESEND_BASE_URL` in environment before running.
See [SETUP.md](./SETUP.md) for details.

## Key Files

- **[CLAUDE.md](./CLAUDE.md)** - Full Claude Code instructions and workflows
- **[SETUP.md](./SETUP.md)** - Environment configuration guide
- **[brand/voice.md](./brand/voice.md)** - Brand voice, tone, and claim guidelines
- **[.env.example](./.env.example)** - Environment variable template

## Workflow

1. **Plan** - Create campaign structure with `/marketing:campaign-plan`
2. **Write** - Compose emails with `/marketing:email-sequence`
3. **Personalize** - Generate group-specific versions with `/personalize`
4. **Review** - Run `/marketing:brand-review` or `node scripts/review.mjs`
5. **Send** - Use Resend tools to send to test addresses
6. **Archive** - Save findings in `review/` folder

## Team Setup

Each team member:
1. Clones the repo
2. Copies `.env.example` → `.env`
3. Adds their personal email to `MY_EMAIL`
4. Runs in practice mode by default
5. Shares campaign files via git

API keys and credentials are **never shared** - each user maintains their own `.env`.

## Security Notes

- 🔒 `.env` is not committed (protected by `.gitignore`)
- 🔒 All test emails use @example.com domain
- 🔒 Safety guard hook enforces address validation
- 🔒 Real API keys never appear in git history
- 🔒 Rotate API keys if accidentally exposed

For more details, see [SETUP.md](./SETUP.md).

## License

Internal use only - Airlines Travel Agency
