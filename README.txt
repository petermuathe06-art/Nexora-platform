NEXORA WEBSITE STARTER

Included: homepage, four service categories, customer request form, provider application form, FAQ, about, contact, privacy and terms pages, mobile-responsive CSS.

FIRST: Open config.js and replace REPLACE_WITH_YOUR_EMAIL with your real monitored business email. This is the only detail that must be changed before testing email enquiries.

IMPORTANT:
- Forms use mailto. They prepare an email draft; the visitor must have an email app and press Send. They do not save submissions to a database.
- No payment gateway, customer accounts, provider accounts, order dashboard, escrow or automatic payouts are included.
- Do not advertise payment acceptance until a payment provider is connected and tested.
- Review and customise privacy and terms for your actual business and applicable laws.
- Do not put passwords, secret keys or payment credentials in public website files.

CLOUDFLARE PAGES:
1. Upload all files and the assets folder to the ROOT of a GitHub repository.
2. Cloudflare Dashboard > Workers & Pages > Create application > Pages > Connect to Git.
3. Select your repository.
4. Framework preset: None.
5. Build command: leave blank.
6. Build output directory: / (root).
7. Deploy and test the pages.dev address on phone and desktop before connecting a custom domain.

This is a front-end starter, not yet a complete marketplace backend.
