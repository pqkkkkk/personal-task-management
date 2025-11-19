# Task Management Application

A full-stack task management application built with .NET 9 Web API, React (TypeScript + Vite), and MySQL database. The application allows users to create, read, update, and delete tasks.

## 🏗️ Tech Stack
- **Frontend**: React 19 with TypeScript, Vite, and Tailwind CSS
- **Backend**: .NET 9 Web API with Entity Framework Core
- **Database**: MySQL 8.x

## 📋 Prerequisites

Before running this application, ensure you have the following installed:

### Option 1: Using Docker (Recommended)
- [Docker Desktop](https://www.docker.com/products/docker-desktop) (version 20.x or higher)
- [Docker Compose](https://docs.docker.com/compose/install/) (version 3.8 or higher)

### Option 2: Running Locally
- [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0)
- [Node.js](https://nodejs.org/) (version 18.x or higher)
- [MySQL](https://dev.mysql.com/downloads/mysql/) (version 8.x or higher)

## 🚀 Getting Started

### Running with Docker (Recommended)

This is the easiest way to run the entire application with all services containerized.

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd source-code
   ```

2. **Configure environment variables (Optional)**
   
   Create a `.env` file in the root directory to customize settings:
   ```env
   # Database Configuration
   MYSQL_ROOT_PASSWORD=pqkiet854
   MYSQL_DATABASE=taskdb
   MYSQL_PORT=3306
   
   # API Configuration
   API_PORT=5291
   ASPNETCORE_ENVIRONMENT=Production
   LOG_LEVEL=Information
   
   # Client Configuration
   CLIENT_PORT=5173
   ```

3. **Build and run the application**
   ```bash
   docker-compose up --build
   ```

   Or run in detached mode:
   ```bash
   docker-compose up -d --build
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5291
   - Swagger UI: http://localhost:5291/swagger

5. **Stop the application**
   ```bash
   docker-compose down
   ```

   To remove volumes (database data):
   ```bash
   docker-compose down -v
   ```

### Running Locally (Development)

#### 1. Setup MySQL Database

1. Start MySQL server
2. Create a database:
   ```sql
   CREATE DATABASE taskdb;
   ```

#### 2. Setup Backend API

1. **Navigate to the API directory**
   ```bash
   cd task-api/task-api
   ```

2. **Update connection string**
   
   Edit `appsettings.Development.json`:
   ```json
   {
     "ConnectionStrings": {
       "DefaultConnection": "Server=localhost;Port=3306;Database=taskdb;User=root;Password=your_password"
     }
   }
   ```

3. **Restore dependencies**
   ```bash
   dotnet restore
   ```

4. **Apply database migrations**
   ```bash
   dotnet ef database update
   ```

5. **Run the API**
   ```bash
   dotnet run
   ```

   The API will be available at: http://localhost:5291

#### 3. Setup Frontend Client

1. **Open a new terminal and navigate to the client directory**
   ```bash
   cd task-client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API endpoint (if needed)**
   
   Update `src/services/api.ts` if your API runs on a different port:
   ```typescript
   const API_BASE_URL = 'http://localhost:5291/api';
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

   The client will be available at: http://localhost:5173

## 📦 Project Structure

```
source-code/
├── docker-compose.yml          # Docker Compose configuration
├── README.md                   # Project documentation
├── task-api/                   # Backend .NET API
│   ├── Dockerfile
│   ├── task-api.sln
│   └── task-api/
│       ├── Controllers/        # API Controllers
│       ├── Data/              # Database Context
│       ├── DTOs/              # Data Transfer Objects
│       ├── Migrations/        # EF Core Migrations
│       ├── Models/            # Domain Models
│       ├── Repositories/      # Data Access Layer
│       ├── Services/          # Business Logic Layer
│       └── Program.cs         # Application Entry Point
└── task-client/               # Frontend React App
    ├── Dockerfile
    ├── src/
    │   ├── components/        # React Components
    │   ├── services/          # API Services
    │   └── types/             # TypeScript Types
    └── package.json
```
