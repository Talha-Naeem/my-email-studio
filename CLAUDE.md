# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Purpose

This is an email marketing studio for an Airlines Travel Agency. The studio is used for planning and writing email campaigns to promote flights, vacation packages, travel deals, and loyalty programs. The studio follows a structured workflow from campaign planning through to safe email delivery using practice servers.

## Folder Structure

- **brand/** - Brand voice guidelines and tone
- **leads/** - Practice customer data (CSV format, all @example.com addresses)
- **campaigns/** - Campaign folders, each containing plan.md, emails/, and groups/ subdirectories
- **notes/** - Working notes and documentation
- **.claude/** - Claude Code configuration (rules, skills, hooks)
- **scripts/** - Automation scripts (e.g., review.mjs for headless reviews)
- **review/** - Review schemas and findings

## Studio Rules

1. Write in plain English throughout the studio
2. **Never send email to real people** - only to @resend.dev test addresses or the configured MY_EMAIL address
3. All practice email addresses must end in @example.com (a reserved domain that cannot receive mail)
4. Ask before deleting anything
5. Sending through Resend is only allowed to test addresses - a safety guard hook enforces this

## File Conventions

### Email Files (campaigns/**/emails/*.md)
Email files follow a strict format defined in `.claude/rules/emails.md`:
- Subject line (50 characters max)
- Preview line (90 characters max)
- Personalization with {{first_name}}
- Exactly one main call-to-action link
- Specific footer with unsubscribe information

### Practice Leads (leads/leads.csv)
Required columns: first_name, last_name, email, group, joined_on, consent
- All emails must be @example.com
- Every row needs consent value
- Organized by traveler segments (e.g., business-travelers, vacation-seekers, budget-explorers, luxury-travelers)

## Key Integrations

### MCP Server (Resend)
Configured in `.mcp.json` with practice mode defaults:
- Uses ${RESEND_API_KEY:-re_practice} for safe credential handling
- Points to localhost:4000 in practice mode (via npx emulate@0.12.3)
- Real credentials never committed to repository

### Safety Guard Hook
`.claude/hooks/send-guard.mjs` is a PreToolUse hook that:
- Blocks emails to any address except @resend.dev or MY_EMAIL
- Prevents broadcast and automation tools that reach multiple recipients
- Cannot be bypassed by Claude - enforced at system level

## Working with Sessions

### Fresh Session Reviews
Review work in a new session (`/exit` then `claude`) for unbiased evaluation. The session that created content retains its own reasoning and rarely questions it.

### Session Management
- Use `claude -n <name>` for named sessions that can be resumed
- Use `--resume <name>` to continue a previous session
- Use `--fork-session` to try multiple approaches from the same starting point
- Use `/compact` to squeeze conversation into summary when memory fills

## Development Workflow

1. **Campaign Creation**: Use `/marketing:campaign-plan` skill to structure campaigns
2. **Email Writing**: Use `/marketing:email-sequence` skill for email sequences
3. **Personalization**: Use `/personalize <campaign-folder>` to create group-specific versions
4. **Review**: Run `/marketing:brand-review` in fresh session, then apply fixes in one message
5. **Automated Review**: `node scripts/review.mjs <campaign-folder>` for headless validation

## Claude Code Features in Use

### Skills
Custom skills stored in `.claude/skills/` with SKILL.md frontmatter:
- `name`: skill command name
- `description`: what the skill does
- `argument-hint`: usage instructions
- `context: fork`: runs in separate context (keeps main chat clean)
- `allowed-tools`: restricts which tools the skill can use

### Path Rules
`.claude/rules/` contains rules that auto-apply to matching file paths using glob patterns.

### Hooks
`.claude/hooks/` contains scripts that run at specific moments (PreToolUse, PostToolUse) registered in `.claude/settings.json`.

## Practice Mode vs Production

**Practice Mode** (default):
- Email server: `npx emulate@0.12.3 start --service resend`
- Base URL: http://localhost:4000
- API Key: re_practice
- Nothing leaves your machine

**Production Mode**:
Set environment variables before running claude:
- `RESEND_API_KEY=re_<your-key>`
- `RESEND_BASE_URL=https://api.resend.com`
- `SENDER_EMAIL_ADDRESS=<verified-sender>`

The safety guard still enforces test-address-only sending.

## Brand Context

This studio is configured for an Airlines Travel Agency brand. Email campaigns will focus on:
- Flight promotions and special fares
- Vacation package deals
- Destination highlights
- Loyalty program benefits
- Seasonal travel opportunities
- Last-minute deals

Traveler segments may include business travelers, vacation seekers, budget explorers, luxury travelers, and frequent flyers.

@brand/voice.md
