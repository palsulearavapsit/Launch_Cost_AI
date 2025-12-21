# VentureScope AI

AI-powered startup launch cost estimation tool built for hackathon demonstration.

## Features

- Clean, modern, responsive design
- Single-page application
- AI-powered cost estimation
- Support for multiple business types (SaaS, Mobile App, E-commerce, AI Tool, Marketplace)
- Target market selection (India, Global)
- Detailed cost breakdown
- Cost reduction tips
- Key assumptions display

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Functional components

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## API Integration

The frontend expects a backend API endpoint at `/api/estimate` that accepts POST requests with the following structure:

```json
{
  "idea": "Startup idea description",
  "businessType": "SaaS",
  "targetMarket": "India"
}
```

Expected response format:

```json
{
  "summary": "Brief startup summary",
  "totalCost": "$10,000 - $50,000",
  "costBreakdown": {
    "technology": "$5,000 - $20,000",
    "technologyDetails": "Description of tech costs",
    "marketing": "$2,000 - $10,000",
    "marketingDetails": "Description of marketing costs",
    "legal": "$1,000 - $5,000",
    "legalDetails": "Description of legal costs",
    "operations": "$1,000 - $5,000",
    "operationsDetails": "Description of operation costs",
    "team": "$1,000 - $10,000",
    "teamDetails": "Description of team costs"
  },
  "assumptions": ["Assumption 1", "Assumption 2"],
  "tips": ["Tip 1", "Tip 2"]
}
```

## Project Structure

```
launch_cost_ai/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── InputSection.jsx
│   │   ├── LoadingState.jsx
│   │   ├── ResultsSection.jsx
│   │   ├── ErrorMessage.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Team

Arav Palsule  
Pranav Parab  
Tanishq Shelar  
Sahil Khilari

## License

This project is built for hackathon demonstration purposes.
