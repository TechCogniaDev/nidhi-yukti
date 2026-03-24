# Nidhi-Yukti

A proprietary, strategic financial engine for integrated wealth tracking and budget optimization.

![Nidhi-Yukti Dashboard](https://github.com/user-attachments/assets/4e0286f8-dc30-403c-9fc4-213e67c07f55)

---

## System Architecture

```
┌───────────────────────────────────────────────────────────────┐
│  Frontend  (React + Vite + Tailwind CSS + Shadcn UI)          │
│  • Dashboard  • Wealth Tracking  • Budgeting  • AI Insights   │
└───────────────────────┬───────────────────────────────────────┘
                        │ REST / JSON (proxied via Vite)
┌───────────────────────▼───────────────────────────────────────┐
│  API Layer  (C# ASP.NET Core Web API v8.0)                    │
│  • Swagger / OpenAPI  • Controllers  • Business Logic         │
└───────┬──────────────────┬──────────────────┬─────────────────┘
        │                  │                  │
┌───────▼───────┐  ┌───────▼───────┐  ┌──────▼──────────────┐
│ Identity      │  │ Azure AI      │  │ Data                │
│ Microsoft     │  │ Foundry Agent │  │ SQL Server +        │
│ Entra ID      │  │ (Insights)    │  │ EF Core Code-First  │
│ (JWT / OAuth) │  │               │  │                     │
└───────────────┘  └───────────────┘  └─────────────────────┘
```

## Folder Structure

```
nidhi-yukti/
├── Backend/
│   ├── NidhiYukti.sln
│   └── NidhiYukti.API/
│       ├── Controllers/
│       │   └── UserFinancialProfilesController.cs
│       ├── Data/
│       │   └── AppDbContext.cs
│       ├── Models/
│       │   └── UserFinancialProfile.cs
│       ├── Program.cs
│       ├── appsettings.json
│       └── NidhiYukti.API.csproj
└── Frontend/
    └── src/
        ├── components/
        │   ├── layout/
        │   │   ├── DashboardLayout.tsx
        │   │   └── Sidebar.tsx
        │   └── ui/
        │       ├── button.tsx
        │       └── card.tsx
        ├── lib/
        │   └── utils.ts
        ├── pages/
        │   ├── AIInsightsPage.tsx
        │   ├── BudgetingPage.tsx
        │   ├── DashboardPage.tsx
        │   └── WealthTrackingPage.tsx
        ├── App.tsx
        └── main.tsx
```

## Tech Stack

| Layer          | Technology                                      |
|----------------|-------------------------------------------------|
| Frontend       | React 19, Vite 6, TypeScript, Tailwind CSS v4   |
| UI Components  | Shadcn UI (Radix UI primitives + CVA)           |
| Backend        | C# ASP.NET Core Web API v8.0                    |
| Documentation  | Swagger / OpenAPI (Swashbuckle)                 |
| Database       | Microsoft SQL Server + EF Core (Code First)     |
| Authentication | Microsoft Entra ID (JWT Bearer via MSAL)        |
| AI Integration | Azure AI Foundry Agent (GPT-4o)                 |
| Payments       | RazorPay                                        |

---

## Getting Started

### Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js ≥ 20](https://nodejs.org/)
- [SQL Server](https://www.microsoft.com/en-us/sql-server) (local or Azure SQL)
- Microsoft Entra ID App Registration

### Backend

```bash
cd Backend/NidhiYukti.API

# Restore dependencies
dotnet restore

# Configure connection string & Entra ID in appsettings.json

# Apply EF Core migrations
dotnet ef migrations add InitialCreate
dotnet ef database update

# Run the API (Swagger UI at http://localhost:5000)
dotnet run
```

### Frontend

```bash
cd Frontend

# Install dependencies
npm install

# Start the dev server (http://localhost:5173)
npm run dev

# Production build
npm run build
```

---

## Key Entities

### `UserFinancialProfile`

| Property               | Type            | Description                        |
|------------------------|-----------------|------------------------------------|
| `Id`                   | `int`           | Primary key                        |
| `UserId`               | `string`        | Entra ID object ID (unique)        |
| `FullName`             | `string`        | User's display name                |
| `MonthlyIncome`        | `decimal(18,2)` | Gross monthly income               |
| `MonthlyExpenses`      | `decimal(18,2)` | Total monthly expenses             |
| `SavingsGoalAmount`    | `decimal(18,2)` | Target savings amount              |
| `CurrentSavings`       | `decimal(18,2)` | Current savings balance            |
| `SavingsGoalTargetDate`| `DateTime`      | Target date for savings goal       |
| `MonthlySurplus`       | computed        | `Income - Expenses` (not mapped)   |
| `SavingsProgress`      | computed        | `% of goal achieved` (not mapped)  |

---

## License

Proprietary — © TechCognia. All rights reserved.
