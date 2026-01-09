# Landing Page - جامعة الرواد (Alrowad University)

This is a [Next.js](https://nextjs.org) project with Supabase integration for the Alrowad University landing page.

## Features

- 🎨 Modern, responsive landing page with Arabic (RTL) support
- 🗄️ Supabase database integration for registration form submissions
- ⏰ Countdown timer for registration deadline
- 📱 Mobile-optimized design
- 🚀 Optimized for Vercel deployment

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase project (get one free at [supabase.com](https://supabase.com))

### Local Development

1. **Clone the repository** (or navigate to the project directory)

```bash
git clone <your-repo-url>
cd "landing page of alrowad + supabase"
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

You can find these values in your Supabase project settings:
- Go to https://app.supabase.com/project/_/settings/api
- Copy the "Project URL" and "anon public" key

4. **Set up Supabase database**

Make sure you have a table named `registrations` in your Supabase database with the following columns:
- `id` (uuid, primary key, auto-generated)
- `full_name` (text)
- `phone` (text)
- `whatsapp` (text)
- `major` (text)
- `created_at` (timestamp, auto-generated)

5. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment to Vercel

### Option 1: Deploy via GitHub (Recommended)

1. **Push your code to GitHub**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Connect to Vercel**

   - Go to [vercel.com](https://vercel.com) and sign in with your GitHub account
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Add Environment Variables**

   In the Vercel project settings:
   - Go to Settings → Environment Variables
   - Add the following variables:
     - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase project URL
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key
   - Make sure to add them for all environments (Production, Preview, Development)

4. **Deploy**

   - Click "Deploy"
   - Vercel will automatically deploy on every push to your main branch

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**

```bash
npm i -g vercel
```

2. **Login to Vercel**

```bash
vercel login
```

3. **Deploy**

```bash
vercel
```

4. **Add Environment Variables**

   Use the Vercel dashboard or CLI:

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
```

5. **Deploy to production**

```bash
vercel --prod
```

## Environment Variables

The following environment variables are required:

| Variable | Description | Where to Find |
|----------|-------------|---------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Supabase Dashboard → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous/public key | Supabase Dashboard → Settings → API |

## Project Structure

```
├── app/              # Next.js app directory
│   ├── page.tsx      # Main landing page
│   ├── layout.tsx    # Root layout
│   └── thank-you/    # Thank you page after submission
├── lib/
│   └── supabase.ts   # Supabase client configuration
└── public/           # Static assets
```

## Important Notes

- ⚠️ Never commit `.env.local` or `.env` files to Git (they're already in `.gitignore`)
- 🔒 Keep your Supabase keys secure - the anon key is safe for public exposure in client-side code
- 📝 Make sure your Supabase table has the correct schema matching the form fields
- 🌐 The project uses Next.js 15 with the App Router

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Vercel Documentation](https://vercel.com/docs)

## Support

For issues or questions, please check the documentation or contact the development team.

# alrowad02
