## 🛫 SkyPort Overview:

SkyPort is a modern, role-based web application portal for airport operations and passenger services. Built with React and Vite, it provides intuitive interfaces for **passengers** to search flights and manage bookings, **employees** to handle booking operations, and **admins** to manage flights, bookings, and users.

Key focus: Responsive design, real-time dashboard analytics, secure auth with role-based access control (RBAC), and seamless data management.

## Features

### Role-Based Dashboards & Pages
- `Passenger`:
  - Flight search & schedule
  - My Bookings (view, cancel)
- `Employee`:
  - Booking management
- `Admin`:
  - Flight CRUD (create/edit/delete)
  - All Bookings (status updates)
  - User management (create/delete)

### Core Components
- **Dashboard**: Stats cards (flights, users, active bookings), monthly booking trend charts (Chart.js), recent activity, quick links
- **Auth**: Login/Register, Profile edit, Protected Routes
- **UI/UX**: Sidebar/Navbar (role-adaptive), Pagination, Seat Selector, Toast notifications

### Additional
- `Data Persistence`: All data of (users, flights, bookings, session, messages) saved to `localStorage` for persistence across sessions. Initialized with **dummy seed data** (`src/data/seed.js`: default users, flights).
- Responsive Bootstrap layouts (AuthLayout, MainLayout)

## 🛠️ Tech Stack
- React
- Vite
- React Router DOM
- Bootstrap 5
- Bootstrap Icons
- Font Awesome
- React Toastify
- JavaScript
- localStorage

## 📸 Screenshots

1- `|Register Page|`

![Register](./src/assets/register.png)

2- `|Login|`
![Login](./src/assets/login.png)


3- `|contact|`
![contact](./src/assets/contact.png)


4- `|admin dashboard|`
![admin dashboard](./src/assets/admin-dashboard.png)
![admin dashboard(bookings)](./src/assets/admin-dashboard(bookings).png)
![admin dashboard(flights)](./src/assets/admin-dashboard(flights).png)
![admin dashboard(users)](./src/assets/admin-dashboard(users).png)
![admin dashboard(profile)](./src/assets/admin-dashboard(profile).png)


5- `|Employee dashboard|`
![Employee dashboard(manage-bookings)](./src/assets/employee(manage-bookings).png)
![Employee dashboard](./src/assets/employee-dashboard.png)
![Employee dashboard(profile)](./src/assets/employee(profile).png)

6- `|Passenger dashboard|`
![Passenger dashboard](./src/assets/passenger-dashboard.png)
![Passenger dashboard(My-bookings)](./src/assets/passenger-dashboard(My-bookings).png)
![Passenger dashboard(flights)](./src/assets/passenger-dashboard(flights).png)
![Passenger-(profile)](./src/assets/passenger-profile.png)




## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## 🔐 Demo Credentials

Use the following demo accounts to explore the portal:
- **Admin:** admin@demo.com  
- **Employee:** employee@demo.com  
- **Passenger:** passenger@demo.com 
**Password:** password123







