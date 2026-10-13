# ecosystem-elevated

![AI Maintained](https://img.shields.io/badge/readme-AI%20maintained-blue)

## Description
A modern web application built with **Next.js 15**, **Tailwind CSS**, **Redux Toolkit**, and a suite of utilities such as **React Hook Form**, **Framer Motion**, and **GSAP**. The project includes middleware for protected routes, security headers, and admin access control, and integrates analytics (PostHog, Google Analytics), error monitoring (Sentry), and payment gateways (Stripe, Razorpay).

## Prerequisites
- Node.js version 18 or later
- npm (comes with Node)

## Installation
1. **Clone the repository**  
   ```bash
   git clone <repository-url>
   cd ecosystem-elevated
   ```

2. **Install dependencies**  
   ```bash
   npm install
   ```

3. **Configure environment variables**  
   - Copy the example file:  
     ```bash
     cp .env.example .env.local
     ```  
   - Fill in the required values in `.env.local` (API URL, authentication cookie names, Cloudinary credentials, Stripe/Razorpay keys, analytics keys, etc.).

## Usage
- **Development server**  
  ```bash
  npm run dev
  ```  
  The app will be available at `[http://localhost:3000`.](http://localhost:3000`.)

- **Build for production**  
  ```bash
  npm run build
  npm start
  ```

## Scripts
| Script | Description |
|--------|-------------|
| `dev`   | Starts the Next.js development server. |
| `build` | Generates an optimized production build. |
| `start` | Runs the production build. |
| `lint`  | Executes ESLint checks. |

## Technologies
- **Next.js** – React framework for server‑side rendering and static site generation.  
- **Tailwind CSS** – Utility‑first CSS framework.  
- **Redux Toolkit** – State management.  
- **React Hook Form** – Form handling with validation.  
- **Framer Motion & GSAP** – Animations.  
- **PostHog, Google Analytics, Sentry** – Monitoring and analytics.  
- **Stripe & Razorpay** – Payment integrations.

## Contributing
Feel free to open issues or submit pull requests. Ensure that new code follows existing linting rules (`npm run lint`) and includes appropriate tests where applicable.

## License
This project is private and not licensed for public distribution.