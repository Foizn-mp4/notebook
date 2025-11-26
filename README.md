# Scalable Web App (3-Day Challenge)

This is a full-stack web application built in 3 days, featuring user authentication, a protected dashboard, and full CRUD functionality. The project is built with a scalable, serverless-first architecture using Next.js and MongoDB.

## ✨ Live Demo

[Link to your deployed Vercel/Netlify app]

## 🚀 Core Features

- **Authentication**: Secure user registration, login, and logout flow using Next-Auth (Auth.js)
- **Security**: Passwords are hashed using `bcryptjs`, and sessions are managed with JWTs
- **Protected Routes**: The `/dashboard` and its associated API routes are protected. Unauthenticated users are redirected to the login page
- **Full-Stack**: Built with Next.js App Router, which serves as both the React frontend and the Node.js (serverless) backend
- **CRUD Dashboard**: Logged-in users can Create, Read, Update, and Delete their own "Notes" from a protected dashboard
- **Responsive UI**: Modern, responsive UI built with TailwindCSS and Shadcn/ui

## 💻 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: MongoDB (with Mongoose)
- **Authentication**: Next-Auth (Auth.js)
- **Styling**: TailwindCSS
- **UI Components**: Shadcn/ui
- **Validation**: Zod & React Hook Form
- **Security**: bcryptjs

## 🏁 Getting Started

To run this project locally, follow these steps:

### 1. Clone the Repository

```bash
git clone https://github.com/Foizn-mp4/notebook
cd notebook
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a file named `.env.local` in the root of the project and add the following variables:

```env
# Get this from a free MongoDB Atlas cluster
MONGODB_URI=your-mongodb-connection-string

# Generate a strong secret with: openssl rand -base64 32
NEXTAUTH_SECRET=your-super-strong-nextauth-secret

# The base URL of your app
NEXTAUTH_URL=http://localhost:3000
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 🔧 API Endpoints

The core API routes are handled within Next.js. Authentication routes (`/api/auth/*`) are managed automatically by Next-Auth.

| Method | Endpoint | Protection | Description |
|--------|----------|------------|-------------|
| `POST` | `/api/register` | Public | Creates a new user with a hashed password |
| `GET` | `/api/notes` | Protected | Fetches all notes for the logged-in user |
| `POST` | `/api/notes` | Protected | Creates a new note for the logged-in user |
| `PUT` | `/api/notes/[id]` | Protected | Updates a specific note owned by the user |
| `DELETE` | `/api/notes/[id]` | Protected | Deletes a specific note owned by the user |

For a complete, executable guide, see the [Postman Collection](https://documenter.getpostman.com/view/50188192/2sB3dJzXzU#intro).

## 📈 Scalability

This application was built from the ground up to be highly scalable:

- **Serverless Backend**: All API routes are serverless functions (e.g., AWS Lambda), which scale automatically from zero to millions of requests
- **Global CDN**: The frontend is served via a global edge network, ensuring low latency for all users
- **Managed Database**: MongoDB Atlas can be scaled vertically (more power) or horizontally (sharding) with the click of a button
- **Stateless Auth**: Using JWTs ensures our authentication is stateless, allowing the backend to scale horizontally without session-management issues

For a detailed analysis, please see the [SCALING.md](SCALING.md) document.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Foizn**
- GitHub: [Foizn-mp4](https://github.com/Foizn-mp4)
- LinkedIn: [Faizan](https://www.linkedin.com/in/faizan-shaik-9a33b3384/)

## ⭐ Show your support

Give a ⭐️ if this project helped you!