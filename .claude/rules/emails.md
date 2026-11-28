---
paths:
  - "campaigns/**/emails/*.md"
---

# Email File Format

Each email file must:

- Start with a line "Subject: ..." of 50 characters or fewer, then a line "Preview: ..." of 90 characters or fewer
- Greet the reader with {{first_name}}
- Have exactly one main link, written as [Button text](https://travel.example/destination)
- End with our sign-off from brand/voice.md, then this two-line footer as plain text, not inside a code block:
  You're receiving this because you subscribed to Airlines Travel Agency updates.
  Airlines Travel Agency, {{company_address}} · Unsubscribe: {{unsubscribe_url}}
