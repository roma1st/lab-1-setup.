# Lab 1 - Next.js TODO App

## Local Development

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000.

## Deployment

### 1) GitHub Pages (static export)

This repository includes an automated workflow in [.github/workflows/deploy.yml](.github/workflows/deploy.yml).

How it works:

1. On each push to `main`, GitHub Actions runs install + build.
2. Build uses static export mode (`NEXT_OUTPUT_MODE=export`) and generates the `out` folder.
3. The workflow uploads and deploys artifacts via GitHub Pages Actions.

Required repository settings:

1. Open `Settings -> Pages`.
2. Choose `Build and deployment -> Source -> GitHub Actions`.

### 2) Vercel (recommended for full Next.js)

1. Sign in to Vercel with your GitHub account.
2. Click `Add New -> Project`.
3. Import repository `lab-1-setup`.
4. Vercel auto-detects Next.js settings.
5. Add environment variables in `Project Settings -> Environment Variables` if needed.
6. Click `Deploy`.

Preview Deployments:

```bash
git checkout -b feature-test
# make changes
git add .
git commit -m "Test preview deployment"
git push -u origin feature-test
```

Vercel will create a unique preview URL for this branch.
