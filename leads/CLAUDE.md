# leads/

## Practice Lead Rules

This folder contains practice customer data for studio development and testing.

### Rules for leads.csv

1. **These are made-up practice people** - all data is fictional for testing purposes
2. **Never add real people or real email addresses** - this ensures no actual customers are contacted during testing
3. **Every row needs a consent value** - required for proper lead management and tracking
4. **Never change the @example.com addresses** - this reserved domain guarantees no real emails are sent

### File Format

The leads.csv file uses these required columns:
- `first_name` - Contact's first name
- `last_name` - Contact's last name
- `email` - Must end in @example.com
- `group` - Customer segment (e.g., umrah-travelers, business-travelers, vacation-seekers, budget-explorers)
- `joined_on` - Date they subscribed (YYYY-MM-DD format)
- `consent` - How consent was obtained (e.g., "website signup")

### Safety

The @example.com domain is reserved by IANA and cannot receive email. This provides an additional safety layer ensuring practice leads never receive actual emails, even if other safeguards fail.
