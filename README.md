# Creative Intelligence Studio

An interactive AI-powered creative intelligence platform for analyzing and optimizing marketing content across multiple channels.

## 🌟 Features

- **Content Intelligence Dashboard** - Overview of all creative assets with AI-powered performance insights
- **Creative Builder** - Interactive editor for creating and optimizing marketing content
- **Performance Analytics** - Real-time metrics and trends for creative performance
- **AI Hotspot Analysis** - Automated detection of high-performing creative elements
- **Multi-Channel Support** - Analyze content across Email, Display, Social, and Video channels

## 🚀 Live Demo

Visit the live application: [https://alonhaze7.github.io/Creative-Intelligence-new/](https://alonhaze7.github.io/Creative-Intelligence-new/)

## 🛠️ Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Recharts** - Data visualization
- **Lucide React** - Beautiful icons

## 📦 Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/alonhaze7/Creative-Intelligence-new.git
cd Creative-Intelligence-new
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Building for Production

```bash
npm run build
```

The static site will be generated in the `out` directory.

## 📁 Project Structure

```
├── app/                    # Next.js app directory
│   ├── page.tsx           # Dashboard home page
│   ├── creative/[id]/     # Creative detail pages
│   └── builder/[id]/      # Creative builder pages
├── components/            # React components
│   ├── dashboard/         # Dashboard components
│   ├── drilldown/         # Detail view components
│   └── builder/           # Builder components
├── lib/                   # Utilities and data
│   └── mockData.ts        # Sample creative data
└── public/                # Static assets

```

## 🚢 Deployment

This project is configured for automatic deployment to GitHub Pages:

1. Push changes to the `main` branch
2. GitHub Actions will automatically build and deploy
3. Site will be available at: `https://alonhaze7.github.io/Creative-Intelligence-new/`

### Manual Deployment

You can also trigger a deployment manually:
1. Go to the "Actions" tab in GitHub
2. Select "Deploy to GitHub Pages"
3. Click "Run workflow"

## 🎨 Key Components

### Dashboard Features
- **FilterBar** - Channel and performance filtering
- **MetricsSummary** - Key performance indicators
- **PerformanceTrend** - Historical performance charts
- **CreativesGrid** - Grid view of all creative assets

### Creative Builder
- **ImageCanvas** - Visual editor with drag-and-drop
- **PromptBar** - AI-powered content generation
- **EditableZone** - Real-time text editing
- **MediaPickerModal** - Asset library integration

### Analytics
- **AIHotspots** - Computer vision-based performance analysis
- **ElementsTable** - Detailed element performance breakdown
- **CreativeRadarChart** - Multi-dimensional performance visualization

## 📝 License

This project is private and proprietary.

## 👥 Contributing

This is a demonstration project. For any questions or suggestions, please open an issue.

---

Built with ❤️ using Next.js and AI-powered insights
