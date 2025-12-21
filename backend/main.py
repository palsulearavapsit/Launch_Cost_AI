from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from gemini import call_gemini
from prompts import build_prompt

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class EstimateRequest(BaseModel):
    idea: str
    business_type: Optional[str] = None
    businessType: Optional[str] = None
    target_market: Optional[str] = None
    targetMarket: Optional[str] = None

@app.post("/api/estimate")
async def estimate(req: EstimateRequest):
    try:
        business_type = req.business_type or req.businessType
        target_market = req.target_market or req.targetMarket

        if not business_type or not target_market:
            raise HTTPException(
                status_code=400,
                detail="Missing business type or target market"
            )

        prompt = build_prompt(
            req.idea,
            business_type,
            target_market
        )

        result = call_gemini(prompt)

        # result is already a dict from call_gemini
        return result

    except HTTPException:
        raise

    except Exception as e:
        print("⚠️ Unexpected error in /api/estimate:", repr(e))
        # Return fallback response
        from gemini import get_fallback_response
        return get_fallback_response()
