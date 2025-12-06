<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/18JLw4d1C7VyiRL3YG6owYfc8ZVrEpCYV


## Getting Started

### 1. Install Node.js
This project requires Node.js to run.
1. Download and install it from [nodejs.org](https://nodejs.org/).
2. Verify installation by running `node -v` in your terminal.

### 2. Install Dependencies
Open your terminal in this project folder and run:
```bash
npm install
```

### 3. Run Locally
To start the development server:
```bash
npm run dev
```
Open your browser to the URL shown (usually `http://localhost:3000` or `http://localhost:5173`).

### 4. Build for Deployment
To create a production build:
```bash
npm run build
```
The output will be in the `dist` folder, ready to be deployed to Vercel, Netlify, or any static hosting.
