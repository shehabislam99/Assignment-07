# Customer Support Ticket System
A lightweight React app to track customer tickets from open to in-progress to resolved.


## About the Project
This project is a frontend ticket management interface for customer support workflows. It helps teams visualize tickets, move work into progress, complete tasks, and review resolved items with simple status tracking.

---

## Project Overview
- Objective: Provide a simple and responsive dashboard for handling support tickets.
- Ticket source: Static local dataset (`src/data/tickets.js`) with 10 sample tickets.
- Core tracking metrics:
  - In Progress count (live, based on selected active tasks)
  - Resolved count (increments when tasks are completed)
- UI includes a clean ticket board, task status panel, and toast feedback for actions.

You can add screenshots or a UI preview image here later.

---

## Key Features
- Ticket list with status, priority, customer name, and created date
- One-click move to "In Progress" from customer ticket cards
- Task completion flow with automatic resolved count updates
- Resolved task list with optional removal
- Real-time toast notifications for important actions
- Responsive layout for desktop and mobile screens

---

## Tech Stack
**Frontend:** React 19 - Vite - CSS  
**UI & Icons:** Tailwind CSS (browser build) - DaisyUI (CDN) - Lucide React - Font Awesome (CDN)  
**Notifications:** React Toastify  
**Tools:** ESLint - npm - Git - VS Code

---

## Dependencies
Major dependencies used in this project:

```json
{
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "lucide-react": "^0.545.0",
  "react-toastify": "^11.0.5",
  "vite": "^7.1.7"
}
```

---

## Installation & Setup
1. Clone the repository and install dependencies:

```bash
git clone https://github.com/your-username/Customer-Support-ticket-system.git
cd Customer-Support-ticket-system
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build:

```bash
npm run preview
```

---

## Folder Structure

```plaintext
Customer-Support-ticket-system/
|
|- public/
|- src/
|  |- assets/
|  |- components/
|  |- data/
|  |- App.jsx
|  |- App.css
|  |- index.css
|  |- main.jsx
|- index.html
|- package.json
|- vite.config.js
```

---

## License
No license file is currently defined in this repository.  
If you plan to open-source this project, add a `LICENSE` file (for example, MIT).

---

## Contact
**Live URL:** Not deployed yet  
**Email:** shihabkhanahab@gmail.com 
**Portfolio:** [Portfolio Link](https://personal-portfolio-website-weld-five.vercel.app/)
