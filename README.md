# 📋 Todo List Application - Dashboard

A modern, feature-rich Todo List application built with Angular and integrated with a Spring Boot backend.

## 🎯 Features

### Dashboard Page
- **📊 Task Summary Cards**: Quick overview of total, completed, pending, and urgent tasks
- **📅 Today's Tasks**: Focus on daily priorities with due times and priority badges
- **📈 Productivity Snapshot**: Visual progress tracking with completion percentage
- **📂 Folder Overview**: Organize tasks into custom folders with color coding
- **➕ Quick Add Task**: Instant task creation with modal form
- **🌙 Dark Mode**: Toggle between light and dark themes
- **🔒 Authentication**: Secure JWT-based authentication

### Design Highlights
- **Responsive Design**: Mobile-first approach, works on all devices
- **Color-Coded Priorities**: 
  - 🟢 LOW → Green
  - 🔵 MEDIUM → Blue
  - 🟠 HIGH → Orange
  - 🔴 URGENT → Red
- **Smooth Animations**: Enhanced UX with Tailwind CSS animations
- **Clean UI**: Minimal and modern interface design

## 🛠️ Tech Stack

- **Frontend**: Angular 17
- **Styling**: Tailwind CSS
- **HTTP Client**: Angular HttpClient
- **Routing**: Angular Router
- **Forms**: Reactive Forms
- **Authentication**: JWT Token-based
- **Backend API**: Spring Boot (REST API)

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── quick-add-task/          # Quick add task modal component
│   ├── guards/
│   │   └── auth.guard.ts            # Route authentication guard
│   ├── models/
│   │   ├── task.model.ts            # Task model and interfaces
│   │   ├── folder.model.ts          # Folder model
│   │   └── user.model.ts            # User and auth models
│   ├── pages/
│   │   └── dashboard/               # Main dashboard page
│   ├── services/
│   │   ├── task.service.ts          # Task API service
│   │   ├── folder.service.ts        # Folder API service
│   │   └── auth.service.ts          # Authentication service
│   ├── app-routing.module.ts        # Application routing
│   ├── app.module.ts                # Main application module
│   └── app.component.ts             # Root component
├── environments/
│   ├── environment.ts               # Development environment
│   └── environment.prod.ts          # Production environment
├── styles.css                       # Global styles
└── index.html                       # Main HTML file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (`npm install -g @angular/cli`)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd todo-list-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API endpoint**
   
   Update the API URL in `src/environments/environment.ts`:
   ```typescript
   export const environment = {
     production: false,
     apiUrl: 'http://localhost:8080/api'  // Your backend URL
   };
   ```

4. **Run the development server**
   ```bash
   npm start
   # or
   ng serve
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:4200`

## 🔧 Configuration

### Backend API Endpoints

The application expects the following API endpoints:

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/today` - Get today's tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/{id}` - Update task
- `PUT /api/tasks/{id}/complete` - Mark task as complete
- `DELETE /api/tasks/{id}` - Delete task
- `GET /api/folders` - Get all folders
- `POST /api/folders` - Create new folder

### Authentication

The app uses JWT token authentication:
- Token is stored in `localStorage` after login
- All API requests include the token in the `Authorization` header
- Auth guard protects routes requiring authentication

## 📱 Dashboard Features

### 1. Task Summary Cards
Shows 4 key metrics:
- Total Tasks
- Completed Tasks
- Pending Tasks
- Urgent Tasks

### 2. Today's Tasks Section
- Displays tasks due today
- Shows overdue tasks in red
- Priority badges for each task
- Quick complete and view actions

### 3. Quick Add Task Modal
- Title (required)
- Description (optional)
- Due date and time
- Priority selection
- Folder assignment

### 4. Productivity Progress
- Visual progress bar
- Completion percentage
- Tasks completed count

### 5. Folder Overview
- Color-coded folders
- Task count per folder
- Click to navigate to folder

## 🎨 Customization

### Theme Toggle
Users can switch between light and dark modes. The preference is saved in `localStorage`.

### Priority Colors
Modify priority colors in `tailwind.config.js`:
```javascript
colors: {
  success: { ... },  // LOW priority
  primary: { ... },  // MEDIUM priority
  warning: { ... },  // HIGH priority
  danger: { ... },   // URGENT priority
}
```

## 🧪 Testing

```bash
# Run unit tests
ng test

# Run end-to-end tests
ng e2e

# Build for production
ng build --configuration production
```

## 📦 Build

```bash
# Development build
ng build

# Production build
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

## 🔐 Security Features

- JWT token authentication
- Auth guard for protected routes
- Secure HTTP-only communication
- Token expiration handling
- Automatic logout on unauthorized requests

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ using Angular and Tailwind CSS

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For support, please open an issue in the repository.

---

**Happy Task Managing! 🎉**