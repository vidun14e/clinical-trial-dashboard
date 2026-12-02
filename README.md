# Clinical Trial Dashboard

A React-based dashboard designed to help clinical research teams monitor trial participants and view enrollment information.

## Overview

Clinical research teams need a simple way to monitor participant enrollment and track participant status.

This application provides a dashboard where users can view participant information, explore enrollment data, search records, and update participant statuses.

**Primary user:** Clinical research coordinator.

## Features

- Dashboard overview with participant and trial statistics.
- Enrollment overview chart.
- Participant status distribution chart.
- Participant table with sample data.
- Search participants by name or ID.
- Filter participants by status.
- View individual participant details.
- Update participant status.
- Empty, loading, and error UI states.
- Responsive layout for different screen sizes.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| TypeScript | Type safety |
| Vite | Development server and build tool |
| Recharts | Dashboard charts |
| Lucide React | Icons |
| CSS | Styling and responsive layout |
| Vitest | Running tests |
| React Testing Library | Testing React components |

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/vidun14e/clinical-trial-dashboard.git
```

Navigate to the project folder:

```bash
cd clinical-trial-dashboard
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check code quality |
| `npm run test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |

## Project Structure

```text
src/
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── components/
│   ├── dashboard/
│   ├── layout/
│   └── participants/
├── data/
├── test/
├── types/
├── App.tsx
├── index.css
└── main.tsx
```

## Technical Decisions

- **Component-based structure:** The application is divided into smaller components to make the code easier to understand and maintain.
- **TypeScript interfaces:** Participant data uses a defined interface to keep its structure consistent.
- **Local mock data:** Sample participant data is stored locally. A backend is not required for this exercise.
- **React state:** React state manages participant search, status filtering, selected participant details, and status updates.
- **Recharts:** Used to display enrollment trends and participant status distribution.
- **Separate CSS files:** Components have their own CSS files, while common styles are maintained in `index.css`.

## Testing

Vitest and React Testing Library are used to test the application.

Current tests cover:

- Displaying participant information.
- Searching participants by name.

Run the tests:

```bash
npm run test:run
```

## Assumptions and Limitations

- Participant information is sample data, not real clinical trial data.
- There is no backend or database integration.
- Participant status updates are stored in React state and are not permanently saved.
- Dashboard statistics and chart values use sample data.

## Author

Vidun E