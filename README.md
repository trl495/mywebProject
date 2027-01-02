# POS Application (Point of Sale)

A full-stack Point of Sale application for managing inventory, customers and sales, with secure role-based access.

- **Backend:** Spring Boot 3.3.3, Java 17, MySQL (repo root)
- **Frontend:** React + TypeScript + Vite, Material-UI (`frontend/` folder)
## Screenshots

### Login
<img width="1801" height="876" alt="image" src="https://github.com/user-attachments/assets/edce86d4-882b-45db-8e0f-60814afba03d" />
<img width="1801" height="832" alt="image" src="https://github.com/user-attachments/assets/9def659f-fa48-48ed-997c-534bc10ff275" />

### Items
<img width="1801" height="896" alt="image" src="https://github.com/user-attachments/assets/d1eabf90-627d-4636-aa2d-f37f8a53e7e0" />


### New Sale
<img width="1882" height="851" alt="image" src="https://github.com/user-attachments/assets/3438dfc3-13c8-42b0-8bea-28ea46250eab" />
<img width="1901" height="862" alt="image" src="https://github.com/user-attachments/assets/77a020c0-1371-4f51-83c3-346792e0519b" />


### Sales Report
![Sales Report](report.png)
## Features

**Authentication and security**
- JWT-based authentication with BCrypt password hashing
- Role-based access control (Admin / User) with roles and users management
- AES encryption for sensitive fields (user ID, login credentials)
- Session handling with automatic redirect to login on session expiry
- Per-role API rate limiting (Caffeine in-memory cache)

**Inventory**
- Item create, update, delete and view
- Search by keyword or starting letter, filter by category
- UUID-based item IDs

**Customers and sales**
- Customer management
- Create a sale: search items, add to a sale list, adjust quantity, pick a customer
- Sale list, total sales and category-based sales report

**Reliability and operations**
- Resilience4j circuit breaker
- Caffeine caching
- Spring Boot Actuator health and metrics
- Swagger / OpenAPI documentation

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Java 17, Spring Boot 3.3.3, Spring Security, Spring Data JPA / Hibernate |
| Database | MySQL |
| Auth | JWT (jjwt), BCrypt, AES |
| Resilience / Perf | Caffeine, Resilience4j |
| API docs / Monitoring | SpringDoc OpenAPI (Swagger UI), Actuator, Micrometer |
| Frontend | React, TypeScript, Vite |
| UI | Material-UI (MUI) |
| State / Routing / HTTP | Redux, React Router, Axios |
| Build | Maven (backend), npm (frontend) |

## Project Structure

```
mywebProject/
├── src/                 # Spring Boot backend
├── pom.xml
├── frontend/            # React frontend
│   ├── src/
│   │   ├── api/         # Axios instance and API helpers
│   │   ├── components/  # Reusable components
│   │   ├── features/    # auth, items, customers, sales, roles, users, dashboard
│   │   ├── hooks/
│   │   ├── routes/
│   │   └── utils/
│   └── .env.example
└── README.md
```

## Getting Started

### Prerequisites
- Java 17
- Maven
- MySQL
- Node.js 18+ and npm

### 1. Backend

1. Create a MySQL database for the application.
2. Open `src/main/resources/application.properties` and set your database URL, username and password. Use your own values, do not commit real passwords.
3. Run the backend from the repository root:

```bash
mvn spring-boot:run
```

The API starts on `http://localhost:8080`.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env` with your own values:

```
VITE_API_URL=http://localhost:8080
VITE_MASTER_KEY=<your AES key>
VITE_IV_PARAMETER=<your AES IV>
```

The AES key and IV must match the values the backend uses. Then start the app:

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## API Overview

| Area | Endpoints |
|------|-----------|
| Auth | `POST /api/auth/login`, `POST /api/authenticate`, `POST /api/authenticate/reload` |
| Items | `GET/POST /api/items`, `GET/PUT/DELETE /api/items/{id}`, `GET /api/items/search`, `GET /api/items/search/category/{category}` |
| Sales | `POST /api/sales`, `GET /api/sales`, `GET /api/sales/{id}`, `GET /api/sales/category/{categoryName}` |
| Customers | `/api/customers` |

Interactive API documentation is available through Swagger UI when the backend is running.

## Notes

- This project was built independently as a learning project, using online resources and AI tools for guidance.
- Frontend AES encryption adds an extra layer on top of HTTPS. Because the key is bundled into the frontend, HTTPS remains the main protection in production.

## Author

**Venkatesh T**
GitHub: [trl495](https://github.com/trl495)
