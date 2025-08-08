# Final Project for JavaScript Course

This is the final project based on knowledge gained from training [learnjavascript.online](https://learnjavascript.online).

This is a simple asset management tool, where user can add an asset from drop-down list and specify its parameters (price, weight, power and id).

Each asset requires defined cost for storage.
The cost storage for a single asset is calculated as function of price, weight and power with different factors (`calculateStorageCost()`).

The JavaScript app displays also graphical statistics with accumlated prices, weights and power of all assets.

Total storage cost for all added assets are logged.

Asset's parameters are sent as fetch API requests to FastAPI server (just background task in Python, not really main goal of this project).
Asset list is updated as GET API fetch during web app init.


![web-app](docs/asset-management-tool.gif)

### Setup

**First time**
clone the repo and
```bash
npm install
```

**Run the `FastAPI` server**

```
cd api_server
python -m venv venv
source venv/Scripts/activate
pip install -r requirements.txt

python app_fastapi.py
```

**Then run the `npm` server**

```bash
npm run serve
```

Browse to [localhost:1234](http://localhost:1234)

### Parcel

This starter uses parcel (v2) to bundle your scripts. [parcel documentation](https://parceljs.org/).

### Build for production

When the project is ready to deploy, it can be buit for production with the following command:

```bash
npm run build
```
