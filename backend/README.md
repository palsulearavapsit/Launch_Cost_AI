# VentureScope AI - Backend

FastAPI backend for AI-powered startup launch cost estimation using Google Gemini.

## Features

- Single endpoint for cost estimation
- Gemini API integration
- Structured JSON responses
- CORS enabled for frontend integration
- Comprehensive error handling
- Async endpoints

## Tech Stack

- Python 3.9+
- FastAPI
- Google Generative AI (Gemini)
- Uvicorn

## Setup

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment

Create a `.env` file with your Gemini API key:

```bash
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

Get your API key from: https://makersuite.google.com/app/apikey

### 3. Run the Server

```bash
uvicorn main:app --reload --port 5000
```

Or using Python:

```bash
python main.py
```

The API will be available at: `http://localhost:5000`

## API Documentation

### Endpoints

#### `GET /`

Health check endpoint

**Response:**

```json
{
  "status": "ok",
  "message": "VentureScope AI API is running",
  "version": "1.0.0"
}
```

#### `POST /estimate`

Estimate startup launch costs

**Request Body:**

```json
{
  "idea": "A SaaS platform for managing freelance projects",
  "business_type": "SaaS",
  "target_market": "India"
}
```

**Business Types:**

- SaaS
- Mobile App
- E-commerce
- AI Tool
- Marketplace

**Target Markets:**

- India
- Global

**Response:**

```json
{
  "summary": "Brief startup summary",
  "total_cost_range": "$10,000 - $50,000",
  "cost_breakdown": {
    "technology": "$5,000 - $20,000 for development",
    "marketing": "$2,000 - $10,000 for user acquisition",
    "legal": "$1,000 - $5,000 for compliance",
    "operations": "$1,000 - $5,000 for tools",
    "team": "$1,000 - $10,000 for freelancers"
  },
  "assumptions": ["Assumption 1", "Assumption 2"],
  "cost_reduction_tips": ["Tip 1", "Tip 2"]
}
```

#### `GET /health`

Detailed health check

**Response:**

```json
{
  "status": "healthy",
  "gemini_configured": true
}
```

### Interactive API Docs

Once the server is running, visit:

- Swagger UI: `http://localhost:5000/docs`
- ReDoc: `http://localhost:5000/redoc`

## Project Structure

```
backend/
├── main.py          # FastAPI app & routes
├── gemini.py        # Gemini API integration
├── prompts.py       # Prompt templates
├── config.py        # Environment configuration
├── requirements.txt # Python dependencies
├── .env            # Environment variables (not in git)
├── .env.example    # Example environment file
└── README.md       # This file
```

## Error Handling

The API handles errors gracefully:

- **400 Bad Request**: Invalid input (idea too short)
- **500 Internal Server Error**: Gemini API failures or processing errors

All errors return:

```json
{
  "detail": "Error message"
}
```

## Development

### Run in Development Mode

```bash
uvicorn main:app --reload --port 5000
```

### Test the API

Using curl:

```bash
curl -X POST "http://localhost:5000/estimate" \
  -H "Content-Type: application/json" \
  -d '{
    "idea": "A mobile app for tracking daily habits",
    "business_type": "Mobile App",
    "target_market": "Global"
  }'
```

Using Python:

```python
import requests

response = requests.post(
    "http://localhost:5000/estimate",
    json={
        "idea": "A marketplace for buying and selling handmade crafts",
        "business_type": "Marketplace",
        "target_market": "India"
    }
)

print(response.json())
```

## Notes

- This is a hackathon demo - no authentication required
- Single Gemini API call per request
- No database or persistent storage
- CORS enabled for all origins (restrict in production)
- Costs are estimates, not guarantees

## Team

Arav Palsule  
Pranav Parab  
Tanishq Shelar  
Sahil Khilari
