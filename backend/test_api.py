"""
Quick test script to verify the /estimate endpoint works
"""
import requests
import json

# Test the root endpoint
print("Testing root endpoint...")
response = requests.get("http://localhost:5000/")
print(f"Status: {response.status_code}")
print(f"Response: {response.json()}\n")

# Test the /estimate endpoint
print("Testing /estimate endpoint...")
test_data = {
    "idea": "A SaaS platform that helps freelancers manage their projects, clients, and invoices in one place",
    "business_type": "SaaS",
    "target_market": "India"
}

response = requests.post(
    "http://localhost:5000/estimate",
    json=test_data,
    headers={"Content-Type": "application/json"}
)

print(f"Status: {response.status_code}")
if response.status_code == 200:
    print("✓ Success!")
    result = response.json()
    print(f"\nResult preview:")
    print(result.get("result", "")[:500] + "...")
else:
    print("✗ Error!")
    print(response.text)
