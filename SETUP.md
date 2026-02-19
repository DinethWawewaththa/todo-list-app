# 🚀 Quick Setup Guide

## Prerequisites Check
Before starting, ensure you have:
- ✅ Node.js v18+ installed (`node --version`)
- ✅ npm v9+ installed (`npm --version`)
- ✅ Angular CLI installed globally (`ng version`)

If Angular CLI is not installed:
```bash
npm install -g @angular/cli
```

## Step-by-Step Setup

### 1. Install Dependencies
```bash
npm install
```

This will install:
- Angular framework and dependencies
- Tailwind CSS for styling
- RxJS for reactive programming
- TypeScript compiler

### 2. Configure Backend API

Open `src/environments/environment.ts` and update the API URL:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'  // Change to your backend URL
};
```

### 3. Start Development Server

```bash
npm start
```

Or use Angular CLI directly:
```bash
ng serve
```

The application will be available at: **http://localhost:4200**

### 4. Backend Requirements

Make sure your Spring Boot backend is running with the following endpoints:

**Authentication:**
- `POST /api/auth/login`
- `POST /api/auth/register`

**Tasks:**
- `GET /api/tasks`
- `GET /api/tasks/today`
- `POST /api/tasks`
- `PUT /api/tasks/{id}`
- `PUT /api/tasks/{id}/complete`
- `DELETE /api/tasks/{id}`

**Folders:**
- `GET /api/folders`
- `POST /api/folders`
- `PUT /api/folders/{id}`
- `DELETE /api/folders/{id}`

## 🎨 Tailwind CSS Setup

Tailwind CSS is already configured. The configuration file is `tailwind.config.js`.

To customize colors or themes, edit:
```javascript
// tailwind.config.js
theme: {
  extend: {
    colors: {
      // Add your custom colors here
    }
  }
}
```

## 🔧 Common Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm test` | Run unit tests |
| `npm run lint` | Lint the code |
| `ng generate component <name>` | Generate new component |
| `ng generate service <name>` | Generate new service |

## 🐛 Troubleshooting

### Port 4200 is already in use
```bash
ng serve --port 4300
```

### Clear Angular cache
```bash
rm -rf .angular/cache
npm start
```

### Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### CORS Issues
Make sure your Spring Boot backend has CORS configured:

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("http://localhost:4200")
            .allowedMethods("GET", "POST", "PUT", "DELETE")
            .allowedHeaders("*")
            .allowCredentials(true);
    }
}
```

## 📁 Project Structure Overview

```
src/app/
├── components/       # Reusable UI components
├── pages/           # Page components (Dashboard, etc.)
├── services/        # Business logic and API calls
├── models/          # TypeScript interfaces and enums
├── guards/          # Route guards for authentication
└── app.module.ts    # Main application module
```

## 🎯 Next Steps

1. Start the backend server
2. Run `npm start` in this directory
3. Navigate to http://localhost:4200
4. Register a new user or login
5. Start managing your tasks!

## 📚 Additional Resources

- [Angular Documentation](https://angular.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [RxJS Documentation](https://rxjs.dev/)

---

**Need help? Check the README.md for detailed documentation!**
