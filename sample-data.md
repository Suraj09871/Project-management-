# Sample MongoDB Data

Use these documents to quickly test the app via MongoDB Compass or `mongosh`. Note: passwords shown below are **plain text examples only** — in the real app, passwords are hashed automatically by bcrypt when a user registers through the API. Don't insert plain-text passwords directly if you want to log in through the app; instead, **register through the UI/API** and then use these as a reference for what the other collections should look like.

## Users Collection (`users`)
Register these through the `/api/auth/register` endpoint or the app's Register page:

```json
[
  { "name": "Alice Sharma", "email": "alice@example.com", "password": "password123" },
  { "name": "Rohan Verma", "email": "rohan@example.com", "password": "password123" }
]
```

## Projects Collection (`projects`)
After logging in as Alice, create these via the app or POST `/api/projects` (replace `user` with Alice's real `_id`):

```json
[
  {
    "name": "E-Commerce Website",
    "description": "Build a full-featured online store with cart and checkout",
    "startDate": "2026-06-01",
    "endDate": "2026-07-15",
    "user": "<alice_user_id>"
  },
  {
    "name": "Mobile Banking App",
    "description": "Design and develop a secure mobile banking application",
    "startDate": "2026-06-10",
    "endDate": "2026-08-01",
    "user": "<alice_user_id>"
  },
  {
    "name": "Internal HR Portal",
    "description": "Employee self-service portal for leave and payroll",
    "startDate": "2026-07-01",
    "endDate": "2026-07-30",
    "user": "<alice_user_id>"
  }
]
```

## Tasks Collection (`tasks`)
Replace `project` and `user` with real ObjectIds from the collections above:

```json
[
  {
    "title": "Design product listing page",
    "description": "Create wireframes and high-fidelity mockups",
    "status": "Completed",
    "project": "<ecommerce_project_id>",
    "user": "<alice_user_id>"
  },
  {
    "title": "Build shopping cart API",
    "description": "Add/remove items, calculate totals",
    "status": "In Progress",
    "project": "<ecommerce_project_id>",
    "user": "<alice_user_id>"
  },
  {
    "title": "Integrate payment gateway",
    "description": "Connect Razorpay/Stripe sandbox for checkout",
    "status": "To Do",
    "project": "<ecommerce_project_id>",
    "user": "<alice_user_id>"
  },
  {
    "title": "Set up user authentication",
    "description": "JWT-based login and biometric support",
    "status": "In Progress",
    "project": "<banking_project_id>",
    "user": "<alice_user_id>"
  },
  {
    "title": "Design leave request form",
    "description": "Simple form for applying and tracking leave",
    "status": "To Do",
    "project": "<hr_portal_project_id>",
    "user": "<alice_user_id>"
  }
]
```

## Comments Collection (`comments`)
Replace `task` and `user` with real ObjectIds:

```json
[
  {
    "text": "Wireframes are done, sharing the Figma link in Slack.",
    "task": "<design_listing_task_id>",
    "user": "<alice_user_id>"
  },
  {
    "text": "Cart total calculation needs to handle discount codes too.",
    "task": "<shopping_cart_task_id>",
    "user": "<rohan_user_id>"
  },
  {
    "text": "Let's use the sandbox keys for now until we get production approval.",
    "task": "<payment_gateway_task_id>",
    "user": "<alice_user_id>"
  }
]
```

## Quickest way to get realistic test data

1. Start the backend and frontend locally.
2. Register 1-2 users through the Register page.
3. Log in and use the **New Project** and **New Task** buttons in the UI to create a few projects and tasks — this is faster and safer than manually inserting documents, since it also correctly generates hashed passwords and valid ObjectId references.
4. Use the Kanban board to drag tasks between statuses, and open the Comments panel on a task to add a few test comments.
