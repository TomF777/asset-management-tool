"""
FastAPI server to handle HTTP requests for asset management.
"""
import os
from dotenv import load_dotenv
import logging
from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

load_dotenv()

# Set loging system
LOG_FORMAT = "%(levelname)s %(asctime)s \
    Function: %(funcName)s \
    Line: %(lineno)d \
    Message: %(message)s"
logging.basicConfig(level=logging.INFO, format=LOG_FORMAT)
logger = logging.getLogger(__name__)

FLASK_PORT = int(os.getenv('FLASK_PORT', None))

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=['null', 'http://localhost:1234'],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT"],
    allow_headers=['*'])



app.fields = []
app.document_data = {"documents": app.fields}



@app.get("/")
async def get_assets(pageSize: int = 10):
    """
    HTTP GET handler
    """
    return JSONResponse(app.document_data)


@app.post("/")
async def update_assets(request: Request):
    """
    HTTP POST handler 
    """
    data = await request.json()

    if not data:
        return {"error": "No data provided"}, 400

    # Validate the incoming data
    try:
        logging.info(data)
        app.fields.append(data)
        logging.info(f"Document data length: {len(app.fields)}")
        logging.info(f" Document Data: {app.document_data}")
    except Exception as e:
        logger.error("No valid state data in Json Body of HTTP POST included. \
                        Error: %s", e)

    else:
        pass
    return JSONResponse({"Message": "Asset Added Successfully"})


# Main block to run the application using Uvicorn server
if __name__ == "__main__":

    uvicorn.run("app_fastapi:app", port=FLASK_PORT, host="0.0.0.0", reload=True)
