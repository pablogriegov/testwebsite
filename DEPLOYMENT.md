# Deployment Guide

This project is built with **Vite + React**, which makes it very easy to deploy to modern static hosting platforms like Vercel or Netlify.

## Option 1: Vercel (Recommended)
Vercel is the easiest way to deploy Vite apps.

1.  **Create a GitHub Repository**:
    *   Initialize a git repo if you haven't: `git init`, `git add .`, `git commit -m "Initial commit"`.
    *   Push your code to a new repository on GitHub.

2.  **Sign up/Login to Vercel**:
    *   Go to [vercel.com](https://vercel.com) and sign in with GitHub.

3.  **Import Project**:
    *   Click "Add New..." > "Project".
    *   Select your `paul-griego-photography` repository.

4.  **Configure Project**:
    *   **Framework Preset**: It should auto-detect as `Vite`.
    *   **Environment Variables**:
        *   Expand "Environment Variables".
        *   Add `GEMINI_API_KEY` with your actual API key value.
    *   Click **Deploy**.

Vercel will build your site and give you a live URL (e.g., `paul-griego-photography.vercel.app`).

---

## Option 2: Netlify

1.  **Sign up/Login to Netlify**:
    *   Go to [netlify.com](https://netlify.com).

2.  **Add New Site**:
    *   Click "Add new site" > "Import from an existing project".
    *   Connect to GitHub and select your repository.

3.  **Build Settings**:
    *   **Build Command**: `npm run build`
    *   **Publish directory**: `dist`

4.  **Environment Variables**:
    *   Click "Site configuration" / "Environment variables" (or "Show advanced" during setup).
    *   Add `GEMINI_API_KEY` and your value.

5.  **Deploy Site**.

---

## Manual Deployment (Drag & Drop)

If you don't want to use git:

1.  Run `npm run build` on your computer.
2.  Locate the `dist` folder that was created in your project directory.
3.  Log in to [Netlify Drop](https://app.netlify.com/drop).
4.  Drag and drop the **`dist` folder** onto the page.
5.  *Note: You may need to manually configure environment variables in the site settings after the initial upload for features requiring the API key to work.*
