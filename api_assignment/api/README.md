# API Assignment — JSON Server + AJAX / Fetch / Axios

This folder contains six independent questions. Each question has its own JSON database and HTML/JS pair.

## Folder map

| Question | JSON file | Page | API port |
|---|---|---|---:|
| Q1 | Q1_db.json | Q1_live_search.html | 3001 |
| Q2 | Q2_db.json | Q2_employee_dashboard.html | 3002 |
| Q3 | Q3_db.json | Q3_task_manager.html | 3003 |
| Q4 | Q4_db.json | Q4_multi_api.html | 3004 |
| Q5 | Q5_db.json | Q5_timetable.html | 3005 |
| Q6 | Q6_db.json | Q6_registration.html | 3006 |

Each JSON file has at least five sample records in every collection. Q4 has five users, five orders, and five products. Q6 has five demo users.

## Setup (one time)

Open a terminal in this `api` folder:

```bash
npm install
```

This installs JSON Server 0.17.4 as a local development dependency.

## Run an assignment

Open a separate terminal for the selected question and run one command:

```bash
npm run q1
npm run q2
npm run q3
npm run q4
npm run q5
npm run q6
```

Run only the matching server for the page you are testing. Each command uses only that question's JSON file and its own port. Do not run two questions on the same port.

Then open the matching HTML file with VS Code Live Server (or another local web server). For example, Q1 uses `http://localhost:3001/products`.

## Features
- Q1: jQuery AJAX live search, loading indicator, product image/name/price, empty state
- Q2: XMLHttpRequest GET + PATCH, optimistic UI and rollback on failure
- Q3: jQuery AJAX GET query filters and PATCH task completion
- Q4: Fetch + Promise.all for users/orders/products with partial-failure warning
- Q5: Fetch timetable by selected day and dynamic table rendering
- Q6: Axios GET duplicate-email check followed by POST

## Important
- Keep the HTML and JS files together in this folder.
- The HTML pages load jQuery/Axios from CDNs, so internet access is needed.
- Q6 stores passwords in a demo JSON file only because this is a learning assignment. Never store plain-text passwords in a real application; use a secure backend with password hashing and authentication.
- JSON Server is a mock API for practice, not a production database.
