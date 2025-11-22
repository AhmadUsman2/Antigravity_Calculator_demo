from fastapi import FastAPI, Request, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel
import uvicorn

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

class CalculationRequest(BaseModel):
    operation: str
    num1: float
    num2: float

@app.get("/")
async def read_root(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})

@app.post("/api/calculate")
async def calculate(request: CalculationRequest):
    if request.operation == "add":
        result = request.num1 + request.num2
    elif request.operation == "subtract":
        result = request.num1 - request.num2
    elif request.operation == "multiply":
        result = request.num1 * request.num2
    elif request.operation == "divide":
        if request.num2 == 0:
            raise HTTPException(status_code=400, detail="Cannot divide by zero")
        result = request.num1 / request.num2
    else:
        raise HTTPException(status_code=400, detail="Invalid operation")
    
    return {"result": result}

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
