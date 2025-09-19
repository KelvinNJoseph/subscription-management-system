# Subscription Management System

A **production-ready subscription tracker** for managing users, payments, and business workflows.  
Built with **Node.js, Express, MongoDB, and JWT authentication**, this project is designed to handle **real users, real money, and real business logic** securely and at scale.

---

## 🚀 Features

- 🔐 **Authentication & Authorization**
  - Secure JWT-based login and session management
  - Role-based access control (Admin, User)

- 👥 **User Management**
  - Create, update, delete, and view users
  - Secure password handling with hashing
  - Excludes sensitive fields in API responses

- 💳 **Subscription Management**
  - Track active, expired, and upcoming subscriptions
  - Flexible subscription plans
  - Support for recurring billing logic

- 📊 **Business Logic & Workflows**
  - Payment status tracking
  - Automated subscription expiration handling
  - Credit/debit logging

- 🛡️ **Security Best Practices**
  - Input validation & error handling
  - Environment variables for secrets
  - Enforced strong typing and schema validation

---

## 🛠️ Tech Stack

- **Backend**: Node.js, Express
- **Database**: MongoDB with Mongoose
- **Auth**: JWT (JSON Web Tokens)
- **Validation**: Mongoose validators + custom middlewares
- **Dev Tools**: ESLint, Prettier, Nodemon

---

## 🤸 Quick Start

Follow these steps to set up the project locally on your machine.

**Prerequisites**

Make sure you have the following installed on your machine:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/en)
- [npm](https://www.npmjs.com/) (Node Package Manager)

**Cloning the Repository**

```bash
git clonehttps://github.com/KelvinNJoseph/subscription-management-system.git
cd subscription-management-system
```

**Installation**

Install the project dependencies using npm:

```bash
npm install
```

**Set Up Environment Variables**

Create a new file named `.env.local` in the root of your project and add the following content:

```env
# PORT
PORT=5500
SERVER_URL="http://localhost:5500"

# ENVIRONMENT
NODE_ENV=development

# DATABASE
DB_URI=

# JWT AUTH
JWT_SECRET=
JWT_EXPIRES_IN="1d"

# ARCJET
ARCJET_KEY=
ARCJET_ENV="development"

# UPSTASH
QSTASH_URL=http://127.0.0.1:8080
QSTASH_TOKEN=

# NODEMAILER
EMAIL_PASSWORD=
```

**Running the Project**

```bash
npm run dev
```

Open [http://localhost:5500](http://localhost:5500) in your browser or any HTTP client to test the project.


