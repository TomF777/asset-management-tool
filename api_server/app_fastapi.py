"""
    The script handles data from sensors/states as HTTP POST request and stores
    its value into InfluxDB or additionally applies anomaly detection with 
    z-score method on sensor data.
    
    Input configuration in two files:
    - analytics_generic_sensors.json -> 
        list of generic sensors to be monitored with z-score anomaly detection
        
    - analytics_vibration_sensors.json ->
        list of vibration sensors to be monitored with z-score anomaly detection
"""
import json
import os
from dotenv import load_dotenv
import logging
from datetime import datetime, UTC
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

# Just simulation of MES data
production_orders = [
    {"id": 1, "order_no": 100, "product_key": "900.000.002"}
]


# key=sensor name;  value=object of class 'AnomalyDetectionZscore' for z-score anomaly detection
app.fields = []
app.document_data = {"documents": app.fields}


#init_app()


@app.get("/")
async def get_assets(pageSize: int = 10):
    return JSONResponse(app.document_data)
    #return production_orders[0]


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
        #state_name = data["StateName"]
        #state_value = data["StateValue"]
        print(data)
        app.fields.append(data)
        print(f"Document data length: {len(app.fields)}")
        print(f" Document Data: {app.document_data}")
    except Exception as e:
        logger.error("No valid state data in Json Body of HTTP POST included. \
                        Error: %s", e)

    else:
        pass
    return JSONResponse({"Message": "Asset Added Successfully"})




# Main block to run the application using Uvicorn server
if __name__ == "__main__":

    uvicorn.run("app_fastapi:app", port=FLASK_PORT, host="0.0.0.0", reload=True)
