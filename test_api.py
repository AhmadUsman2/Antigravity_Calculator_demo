import requests
import sys

def test_calculate():
    base_url = "http://127.0.0.1:8000/api/calculate"
    
    # Test Addition
    resp = requests.post(base_url, json={"operation": "add", "num1": 5, "num2": 3})
    if resp.status_code == 200 and resp.json()["result"] == 8:
        print("Addition Test: PASSED")
    else:
        print(f"Addition Test: FAILED. Got {resp.status_code}, {resp.text}")

    # Test Subtraction
    resp = requests.post(base_url, json={"operation": "subtract", "num1": 10, "num2": 4})
    if resp.status_code == 200 and resp.json()["result"] == 6:
        print("Subtraction Test: PASSED")
    else:
        print(f"Subtraction Test: FAILED. Got {resp.status_code}, {resp.text}")

    # Test Multiplication
    resp = requests.post(base_url, json={"operation": "multiply", "num1": 7, "num2": 6})
    if resp.status_code == 200 and resp.json()["result"] == 42:
        print("Multiplication Test: PASSED")
    else:
        print(f"Multiplication Test: FAILED. Got {resp.status_code}, {resp.text}")

    # Test Division
    resp = requests.post(base_url, json={"operation": "divide", "num1": 20, "num2": 5})
    if resp.status_code == 200 and resp.json()["result"] == 4.0:
        print("Division Test: PASSED")
    else:
        print(f"Division Test: FAILED. Got {resp.status_code}, {resp.text}")

    # Test Division by Zero
    resp = requests.post(base_url, json={"operation": "divide", "num1": 5, "num2": 0})
    if resp.status_code == 400 and "Cannot divide by zero" in resp.text:
        print("Division by Zero Test: PASSED")
    else:
        print(f"Division by Zero Test: FAILED. Got {resp.status_code}, {resp.text}")

if __name__ == "__main__":
    try:
        test_calculate()
    except requests.exceptions.ConnectionError:
        print("Error: Could not connect to server. Is it running?")
        sys.exit(1)
