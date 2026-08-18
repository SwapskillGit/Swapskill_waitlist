# Waitlist Connect

We are now going to properly build and fix the SwapSkill Waitlist system.

IMPORTANT:

Do NOT redesign the entire website.

Do NOT change unrelated sections.

Do NOT make unnecessary visual changes.

Do NOT create duplicate databases, duplicate tables, or duplicate submission systems.

I have attached screenshots showing the exact waitlist flow and role-specific forms that I want to implement. Use them as the UI/UX reference.

FIRST, inspect the existing SwapSkill project and understand:

- Current waitlist modal/components

- Current form state management

- Current database/backend

- Existing database tables

- Existing submission logic

- Existing validation

- Existing success/error handling

Before making changes, reuse the existing architecture wherever possible.

The waitlist has EXACTLY 5 roles:

1. Student

2. Startup

3. Mentor

4. Institution / TPO

5. Company

The first screen allows the user to select ONE role.

After selecting a role, the user sees the corresponding role-specific information form.

CORE REQUIREMENT:

Every piece of information entered by a user MUST be stored successfully in the database when they submit the waitlist.

No field should be collected in the UI and then lost.

No field should exist only in frontend state.

No role-specific information should be discarded.

Create ONE reliable waitlist submission system rather than separate disconnected systems for each role.

The central submission should contain:

- id

- role

- full_name

- email

- contact_number

- state

- city

- early_join_interest

- additional_notes

- created_at

- updated_at

Role-specific information should also be stored properly, using the existing database architecture if possible. A structured JSON/JSONB field for role-specific information is acceptable if that is the cleanest approach.

The role-specific data must support:

STUDENT:

- college/university

- course

- graduation year

- skills

STARTUP:

- startup name

- startup stage

- roles needed

- website/LinkedIn

- startup description

MENTOR:

- areas of expertise

- years of experience

- current role

- LinkedIn profile

- company/firm

INSTITUTION / TPO:

- institution name

- role (TPO/faculty)

- number of students

- department

COMPANY:

- company name

- industry

- hiring/collaboration needs

- company size

DATA INTEGRITY REQUIREMENTS:

1. Selected role must be saved.

2. Every entered field must be saved.

3. Required fields must be validated.

4. Optional fields must remain optional.

5. Dropdown selections must be saved.

6. Multi-select selections must save ALL selected values.

7. Long text/textarea values must be saved completely.

8. Interest rating 1–5 must be saved.

9. State and city values must be saved.

10. Users must not lose entered information while scrolling.

11. Users must not lose information when moving between steps.

12. Submit must not create duplicate records from accidental multiple clicks.

13. Show a loading state while submitting.

14. Show a clear success state after successful submission.

15. Show a clear error state if database submission fails.

16. Allow the user to retry after a failed submission.

17. Automatically record created_at and updated_at.

IMPORTANT:

Do not just make the frontend LOOK like it works.

Verify that the actual database receives the complete submission.

Create a clean, maintainable implementation that can later be connected to an admin dashboard so we can view and manage all waitlist registrations.

For this first implementation, focus ONLY on:

- understanding the existing architecture

- establishing/fixing the central waitlist data structure

- ensuring reliable database persistence

- ensuring the five roles can be supported

Do NOT redesign the role cards or individual forms yet.

Do NOT modify unrelated parts of the website.

After making the changes, verify that the implementation builds correctly and that there are no console/runtime errors.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0a907ae9-5383-4e95-bd5f-a11c3fb14f60).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

# Swapskill_waitlist

# Swapskill_waitlist
