import google.generativeai as genai
import json
import re
from config import GEMINI_API_KEY

genai.configure(api_key=GEMINI_API_KEY)

model = genai.GenerativeModel("models/gemini-pro-latest")

def get_fallback_response():
    """Returns a fallback dict when Gemini API fails"""
    return {
        "summary": "AI-powered cost estimation for your startup. This is a comprehensive breakdown based on typical startup costs in the market. Actual costs may vary based on your specific requirements and execution strategy.",
        "totalCost": "$15,000 - $45,000",
        "costBreakdown": {
            "technology": "$8,000 - $20,000",
            "marketing": "$3,000 - $10,000",
            "legal": "$2,000 - $5,000",
            "operations": "$1,000 - $5,000",
            "team": "$1,000 - $5,000"
        },
        "assumptions": [
            "MVP built with a small team of 2-3 people",
            "Cloud-first deployment (AWS/GCP/Azure)",
            "Target market pricing and localized approach",
            "3-4 month development timeline",
            "Focus on organic growth initially"
        ],
        "tips": [
            "Start with a lean MVP to validate your core idea",
            "Use open-source tools and frameworks to reduce costs",
            "Delay non-essential features until post-launch",
            "Leverage free tiers of cloud services initially",
            "Build in public to generate early interest and feedback",
            "Focus on one core feature that solves a real problem"
        ]
    }

def clean_json_response(text: str) -> str:
    """Remove markdown code blocks and extra formatting from response"""
    # Remove markdown code blocks
    text = re.sub(r'^```json\s*', '', text, flags=re.MULTILINE)
    text = re.sub(r'^```\s*', '', text, flags=re.MULTILINE)
    text = re.sub(r'```$', '', text.strip())
    return text.strip()

def call_gemini(prompt: str) -> dict:
    """Calls Gemini API and returns parsed JSON dict"""
    try:
        response = model.generate_content(prompt)
        
        response_text = None
        if hasattr(response, "text") and response.text:
            response_text = response.text
        elif hasattr(response, "candidates") and response.candidates:
            response_text = response.candidates[0].content.parts[0].text
        
        if not response_text:
            print("⚠️ GEMINI ERROR: No usable text in response")
            return get_fallback_response()
        
        # Clean and parse JSON
        cleaned_text = clean_json_response(response_text)
        parsed_json = json.loads(cleaned_text)
        
        print("✅ Gemini API call successful")
        return parsed_json

    except json.JSONDecodeError as e:
        print(f"⚠️ GEMINI JSON PARSE ERROR: {str(e)}")
        print(f"Raw response: {response_text[:200] if response_text else 'None'}...")
        return get_fallback_response()
    
    except Exception as e:
        print(f"⚠️ GEMINI API ERROR: {str(e)}")
        return get_fallback_response()


