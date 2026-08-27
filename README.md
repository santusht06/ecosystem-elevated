# ecosystem-elevated

## Description
A modern web application built with **Next.js 15**, **Tailwind CSS**, **Redux Toolkit**, and a suite of utilities such as **React Hook Form**, **Framer Motion**, and **GSAP**. The project includes middleware for protected routes, security headers, and admin access control, and integrates analytics (PostHog, Google Analytics), error monitoring (Sentry), and payment gateways (Stripe, Razorpay).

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
  The app will be available at `http://localhost:3000`.

- **Build for production**  
  ```bash
  npm run build
  npm start
  ```

## Scripts
| Script | Description |
