---
name: personalize
description: Write a version of each campaign email for every lead group in leads/leads.csv. Use when a campaign's emails are final and you want one copy per group.
argument-hint: "[campaign folder]"
context: fork
allowed-tools: Read, Glob, Grep, Write
---

# Personalize Campaign Emails by Lead Group

This skill creates group-specific versions of campaign emails.

## What You Do

1. **Check for campaign folder argument**
   - If no argument provided: List all campaign folders in campaigns/ and stop
   - If argument provided: Use that campaign folder path

2. **Read leads/leads.csv** to find all unique lead groups in the `group` column

3. **Find all email files** in `<campaign folder>/emails/*.md`

4. **For each email file:**
   - Read the original email
   - For each lead group:
     - Create a personalized version that:
       - Keeps the same Subject line
       - Keeps the same Preview line
       - Keeps the same {{first_name}} greeting format
       - Adjusts the opening line (first paragraph after greeting) to speak to that group's interests
       - Changes one example or detail in the body to be relevant to that group
       - Keeps the same link and CTA
       - Keeps the same sign-off and footer exactly as-is
     - Save to `<campaign folder>/groups/<group>/emails/<original filename>`

5. **Reply with a concise summary only:**
   - Total number of files written
   - One example opening line for each group (to show the personalization)

## Important Rules

- Never change the subject line, preview line, link, or footer
- Keep the email structure and format exactly the same
- Only personalize the opening line and one example/detail in the body
- Create the groups subdirectories if they don't exist
- Use the exact filename from the original email

## Example Output

When finished, your reply should look like:

```
Wrote 12 files (3 groups × 4 emails)

Example opening lines by group:

umrah-travelers: "We're adding umrah visa processing to our services..."
business-travelers: "For your business travel, we now offer expedited visa services..."
vacation-seekers: "Planning your next vacation? We now handle visa processing..."
```

Do not include any other explanation or details about what you did.
