# नांदगाव ग्रामपंचायत | Nandgaon Gram Panchayat

Official Government Portal for Nandgaon Village, Maharashtra, India.

## 🏛️ About

This is a comprehensive digital portal for the Gram Panchayat (Village Council) of नांदगाव, providing citizens with easy access to government services, notices, schemes, and transparency information.

## ✨ Features

- **Homepage** - Village information, quick actions, and news ticker
- **About Us** - Mission, vision, and Panchayat functions
- **Members** - Elected representatives and their contact information
- **Services** - Online services and certificate applications
- **Forms** - Downloadable government forms
- **Notices** - Official announcements and tenders
- **Schemes** - Government welfare programs
- **Transparency** - Budget, expenditure, and RTI information
- **Gallery** - Photos of events and development activities
- **Contact** - Office information and contact form

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui + Radix UI
- **Icons:** Lucide React
- **Analytics:** Vercel Analytics
- **Fonts:** Geist Sans & Geist Mono

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.17 or later
- **npm** or **pnpm** or **yarn**

## 🚀 Getting Started

### 1. Clone or Download the Project

Download the ZIP file and extract it, or clone the repository.

### 2. Install Dependencies

Open the project folder in VS Code or your terminal and run:

\`\`\`bash
# Using npm
npm install

# Using pnpm
pnpm install

# Using yarn
yarn install
\`\`\`

### 3. Run the Development Server

\`\`\`bash
# Using npm
npm run dev

# Using pnpm
pnpm dev

# Using yarn
yarn dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

## 📁 Project Structure

\`\`\`
nandgaon-grampanchayat/
├── app/                      # Next.js App Router pages
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   ├── forms/               # Forms page
│   ├── gallery/             # Gallery page
│   ├── members/             # Members page
│   ├── notices/             # Notices page
│   ├── schemes/             # Schemes page
│   ├── services/            # Services page
│   ├── transparency/        # Transparency page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── ui/                  # shadcn/ui components
│   ├── header.tsx           # Site header
│   ├── footer.tsx           # Site footer
│   ├── banner.tsx           # Hero banner
│   └── ...                  # Other components
├── lib/                     # Utility functions
├── public/                  # Static assets (images)
├── hooks/                   # Custom React hooks
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
└── next.config.mjs          # Next.js config
\`\`\`

## 🎨 Customization

### Update Village Information

Edit the content in the following files:

- `components/header.tsx` - Village name and logo
- `components/footer.tsx` - Contact information
- `app/page.tsx` - Homepage content
- `app/about/page.tsx` - About information
- `app/members/page.tsx` - Member details

### Change Colors

Edit the design tokens in `app/globals.css`:

\`\`\`css
@theme inline {
  --color-primary: #1e40af;      /* Primary blue */
  --color-accent: #059669;       /* Accent green */
  /* ... other colors */
}
\`\`\`

### Add/Update Images

Place images in the `public/` folder and reference them:

\`\`\`tsx
<img src="/your-image.jpg" alt="Description" />
\`\`\`

## 🏗️ Building for Production

\`\`\`bash
# Using npm
npm run build
npm start

# Using pnpm
pnpm build
pnpm start

# Using yarn
yarn build
yarn start
\`\`\`

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy with one click

### Other Platforms

This is a standard Next.js application and can be deployed to any platform that supports Node.js:

- Netlify
- Railway
- DigitalOcean
- AWS
- Google Cloud

## 📝 Environment Variables

If you need to add environment variables (for database, email, etc.), create a `.env.local` file:

\`\`\`env
# Example environment variables
# DATABASE_URL=your_database_url
# SMTP_HOST=your_smtp_host
# SMTP_PORT=587
\`\`\`

## 🤝 Contributing

This is a government project. For modifications or improvements, please contact the Gram Panchayat office.

## 📄 License

This project is developed for नांदगाव ग्रामपंचायत, Maharashtra Government.

## 📞 Support

For technical support or queries:

- **Email:** nandgaon.gp@maharashtra.gov.in
- **Phone:** +91 1234567890
- **Office:** Gram Panchayat Office, Nandgaon

---

**Developed with ❤️ for नांदगाव ग्रामपंचायत**
