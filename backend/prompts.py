def build_prompt(idea: str, business_type: str, target_market: str) -> str:
    return f"""
You are a startup cost analyst. Analyze this startup and return ONLY a valid JSON object.

Startup Idea: {idea}
Business Type: {business_type}
Target Market: {target_market}

Return ONLY valid JSON with this exact structure (no markdown, no code blocks, no additional text):

{{
  "summary": "Brief summary of the startup idea and its market potential",
  "totalCost": "$XX,XXX - $XX,XXX",
  "costBreakdown": {{
    "technology": "$X,XXX - $X,XXX",
    "marketing": "$X,XXX - $X,XXX",
    "legal": "$X,XXX - $X,XXX",
    "operations": "$X,XXX - $X,XXX",
    "team": "$X,XXX - $X,XXX"
  }},
  "assumptions": [
    "Assumption 1",
    "Assumption 2",
    "Assumption 3"
  ],
  "tips": [
    "Cost reduction tip 1",
    "Cost reduction tip 2",
    "Cost reduction tip 3"
  ]
}}

IMPORTANT: Return ONLY the JSON object. Do not include markdown formatting, code blocks, or any explanatory text.
"""
