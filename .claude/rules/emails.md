---
paths:
  - "campaigns/**/emails/*.md"
---

# Email File Format Rules

Every email file in any campaign must follow this exact structure:

## Header Requirements

Each email must start with:
- **Subject line**: Must begin with "Subject: " followed by text of 50 characters or fewer
- **Preview line**: Must follow on the next line, beginning with "Preview: " followed by text of 90 characters or fewer

## Personalization

Emails must greet the reader using the personalization tag {{first_name}} to address them by their first name.

## Call-to-Action

Each email must contain **exactly one main link** formatted as a markdown link with this structure:
```
[Button text](https://kettlebird.example/steep-club)
```

The link text should be action-oriented and the URL should point to the appropriate Kettlebird destination.

## Footer Requirements

Every email must end with:

1. **Brand sign-off**: Use the sign-off specified in brand/voice.md
2. **Legal footer**: Include this exact two-line footer as plain text (not in a code block):
   ```
   You're getting this because you joined the Kettlebird Tea waitlist.
   Kettlebird Tea, {{company_address}} · Unsubscribe: {{unsubscribe_url}}
   ```

The footer uses personalization tags for company address and unsubscribe URL to ensure each recipient gets properly formatted information.
