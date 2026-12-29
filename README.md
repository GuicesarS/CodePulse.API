# CodePulse.API

[![CI](https://github.com/GuicesarS/CodePulse.API/actions/workflows/ci.yml/badge.svg)](https://github.com/GuicesarS/CodePulse.API/actions/workflows/ci.yml)

A **real-world REST API** built with **ASP.NET Core Web API** and integrated with a modern **Angular 21** frontend.
This project was developed with the goal of applying full stack concepts and best practices.

---

## 🔧 Technologies

<p align="center">
  <!-- Languages -->
  <img src="https://skillicons.dev/icons?i=cs,ts,html,css,bootstrap" height="40" />
</p>

<p align="center">
  <!-- Frameworks & Tools -->
  <img src="https://skillicons.dev/icons?i=dotnet,angular,github,postman" height="40" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg" width="40" height="40" alt="SQL Server" />
</p>

> Full stack project focused on REST principles, role-based security, and seamless frontend–backend integration.

---

## 📌 About the Project

**CodePulse** is a blog management system that exposes a RESTful API to handle blog posts, categories, and authentication.
The backend is responsible for business rules, data persistence, and security, while the Angular frontend consumes the API and provides a responsive user experience.

This repository contains both parts of the application:

| Path | Content |
| --- | --- |
| `src/CodePulse.API` | ASP.NET Core 8 REST API |
| `src/CodePulseUI/CodePulse` | Angular frontend |

---

## ✨ Features

* JWT-based authentication and authorization
* CRUD operations for blog posts
* CRUD operations for categories
* Many-to-many relationship between posts and categories
* Entity Framework Core with SQL Server
* Data validation and error handling
* Swagger / OpenAPI documentation
* CORS configuration for Angular integration

---

## 🧱 Architecture Overview

The API is a **single ASP.NET Core project**, organised in folders by responsibility. Controllers receive the requests, map DTOs and call repositories through interfaces; there is no separate application or domain layer.

* **Controllers** – Handle HTTP requests and responses
* **Repositories** – Encapsulate data access logic
* **Domain Models** – Represent business entities
* **DTOs** – Data transfer between API and client
* **EF Core** – ORM for database access

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

* .NET 8 SDK
* SQL Server (LocalDB or local instance)
* SQL Server Management Studio (SSMS)
* Visual Studio 2022
* Node.js (LTS)
* Angular CLI

---

### 🔹 Backend Setup

Clone the repository:

```bash
git clone https://github.com/GuicesarS/CodePulse.API.git
cd CodePulse.API
```

Provide your own settings through environment variables. **Never commit real credentials.**

```bash
cd src/CodePulse.API/CodePulse.API
export ConnectionStrings__CodePulseConnectionString="<your SQL Server connection string>"
export Jwt__Key="<a long random key>"
```

On Windows PowerShell use `$env:Jwt__Key = "<a long random key>"`.

Apply the migrations (there are two database contexts) and run the API:

```bash
dotnet restore
dotnet ef database update --context ApplicationDbContext
dotnet ef database update --context AuthDbContext
dotnet run --launch-profile https
```

The API will be available at:

```
https://localhost:7196
```

Swagger documentation:

```
https://localhost:7196/swagger
```

---

### 🔹 Frontend Setup

From the repository root:

```bash
cd src/CodePulseUI/CodePulse
npm install
npm start
```

---

## 🔐 Authentication

The API uses **JWT (JSON Web Token)** for authentication.

* Login endpoint issues an access token
* Token is validated on protected endpoints
* Role-based authorization is supported

---

## 📡 Example Endpoints

```http
GET    /api/BlogPost
GET    /api/BlogPost/{id}
POST   /api/BlogPost
PUT    /api/BlogPost/{id}
DELETE /api/BlogPost/{id}
```

```http
GET    /api/Categories
POST   /api/Categories
PUT    /api/Categories/{id}
```

---

## 🧪 Testing & Development

* Endpoints can be tested using **Swagger** or **Postman**
* Entity Framework Core migrations manage database schema
* CORS is configured for local Angular development
* Controller tests (xUnit, Moq, FluentAssertions) run in CI: `dotnet test src/CodePulse.API/CodePulse.API.sln`

---

## 👨‍💻 Author

Developed by **Guilherme César Soares**

---

## 📄 License

This project is licensed under the **MIT License**.
See the `LICENSE` file for more details.
