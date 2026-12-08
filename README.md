# LevelUp React App

# Level Up Graduate Management System

A full-stack CRUD (Create, Read, Update, Delete) web application built for the Level Up Practical Assessment. It consists of a **React + Tailwind CSS** frontend paired with an **ASP.NET Core (.NET 10) Web API** structured using Clean Architecture.

---

## Prerequisites

Before running the project from a fresh clone, ensure you have the following installed:

* [.NET 10 SDK](https://microsoft.com)
* [Node.js](https://nodejs.org) (v18 or higher) and `npm`

---

## Getting Started (Running from a Fresh Clone)

You will need **two terminals** running side-by-side: one for the C# backend API and one for the React frontend.

### 1. Run the Backend API (`levelup-api`)

1. Open a terminal and navigate into the API directory:
   ```powershell
   cd levelup-api
   ```
2. Restore dependencies and start the API server using the `http` launch profile:
   ```powershell
   dotnet run --project src/LevelUp.Api --launch-profile http
   ```
3. The API will start at **`http://localhost:5045`**.
   * You can inspect and test all endpoints interactively via Swagger UI at **`http://localhost:5045/swagger`**.

### 2. Run the Frontend App (`levelup-app`)

1. Open a second terminal and navigate into the frontend directory:
   ```powershell
   cd levelup-app
   ```
2. Install the required npm packages:
   ```powershell
   npm install
   ```
3. Start the Vite development server:
   ```powershell
   npm run dev
   ```
4. Open the app in your browser at **`http://localhost:5173`**.

---

## Technical Decisions & Architecture

### Database Provider: `JsonFile`
I configured `Database:Provider` in `src/LevelUp.Api/appsettings.json` to use **`JsonFile`** (storing records in `App_Data/Graduates.json`).

**Why I chose `JsonFile`:**
* **Zero External Setup & Portability:** Unlike SQL Server, `JsonFile` requires no database server installation, connection strings, or EF Core migrations, allowing anyone cloning the repository to run the project immediately out of the box.
* **Data Persistence:** Unlike the `InMemory` provider, graduate records persist across API restarts in a human-readable JSON file (`App_Data/Graduates.json`) that is easy to inspect and debug during development.
* **Thread-Safe File Access:** Implemented a `SemaphoreSlim` lock in `JsonFileRepository<T>` so concurrent HTTP requests read and write to `Graduates.json` safely without file-lock conflicts.

### Other Key Implementation Decisions
* **Clean Architecture & Generic Repository:** Kept business rules isolated inside `GraduateService` (`LevelUp.Application`) and data persistence behind `IRepository<T>`, allowing the storage provider to be swapped via configuration without changing controllers or services.
* **Server-Side Validation & Derived Fields:** Enforced email format validation, past-only `DateOfBirth` checks, automatic `Age` calculation, and automatic UTC timestamps (`DateCreated` and `DateEdited`) in `GraduateService` rather than trusting client-side values.
* **Soft Deletes:** Implemented soft deletion (`IsDeleted = true`) so deleted graduates are hidden from active list and detail queries while preserving historical records in storage.
* **Responsive Mobile-First UI:** Styled the React frontend with Tailwind CSS to match the desktop and mobile reference designs—adapting table columns, button stacking, detail grids, and confirmation popups across screen sizes.

---

## What I Would Do With More Time

* I will be adding animations to the site but I would have liked to add a search functionality to allow a user to search and filter through Graduates for a specific Graduate.
* Adding a limit of let's say 10 Graduates and then having sperates pages so the table stays fast and easy to scan as data grows.

* Switch to SQL Server for Production: Migrate from JsonFile to SQL Server using EfRepository<T> and EF Core migrations for stronger concurrency, indexing, and scalability under heavy traffic. I had issues with SQL migration and had to resort to using JSON instead, though I would like to have a go at SQL migration again.

## DISCLAIMER 

*While I kept my main source of information while building this app to Google, W3 Schools, React.dev Learn, Scrimba Courses and Youtube. I did also use AI, with Google Overview but I limited it to code review(and I made sure it didn't just give me the fixed code but instead told me where my bugs were - I still wrote all the code.) and for debugging especially while dealing with an issue with Github Desktop where for some reason my LevelUp-App folder did not load onto Github. 

* Another way AI Overview helped me was with understanding concepts and with sources so I could about what I needed to write. 

* I also used Scrimba's Courses on Tailwind CSS and ReactJS in order to help me build this site.

 ## Animations, Interactions and Responsive 
 * I added animations to the retro strips and Heading elements to make the site feel more alive.
 * I added animations to the buttons and rotation to the rocket image to help show a user that something is/will happen(UX) when and if they press the button.
 * I also added a 'hover up' transformation with translatY() to the site Logo as I thought it was a nice nod to the "LevelUp" program, I also added decoration to the nav menu items on hover to make the site feel more interactive and to help with UX.
 * I also added an entrance animation to the Delete Popup, I tried mimicking the MacOS window opening animation.
 * I made sure the site was responsive and matches the designs given for both Desktop and Mobile.

## Overall 

* I really enjoyed building this project though I struggled mostly with C# and will be committing myself to online courses and Youtube videos to learn it better. 

