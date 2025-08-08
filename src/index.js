import FetchWrapper from "./fetch-wrapper.js";
import { capitalize, calculateStorageCost } from "./helpers.js";
import snackbar from "snackbar";
import AppData from "./app-data.js";
import "snackbar/dist/snackbar.min.css";


// We're using a newer version (3.5.x) and following the instructions for Webpack/Parcel
// https://www.chartjs.org/docs/3.5.0/getting-started/integration.html#bundlers-webpack-rollup-etc
import Chart from "chart.js/auto";


const API = new FetchWrapper(
  "http://localhost:5001"
);

const appData = new AppData();

const list = document.querySelector("#asset-list");
const form = document.querySelector("#create-form");
const name = document.querySelector("#create-name");
const price = document.querySelector("#create-price");
const weight = document.querySelector("#create-weight");
const power = document.querySelector("#create-power");
const assetId = document.querySelector("#create-asset-id");

const displayEntry = (name, price, weight, power, id) => {
  appData.addFood(price, weight, power);
  list.insertAdjacentHTML(
    "beforeend",
    `<li class="card">
        <div>
          <h3 class="name">${capitalize(name)}</h3>
          <div class="storageCosts"> Storage costs: ${calculateStorageCost(
            price,
            weight,
            power
          )} $</div>
          <ul class="macros">
            <li class="price"><div>Price</div><div class="value">${price}$</div></li>
            <li class="weight"><div>Weight</div><div class="value">${weight}g</div></li>
            <li class="power"><div>Power</div><div class="value">${power}W</div></li>
            <li class="id"><div>ID</div><div class="value">${id}</div></li>
          </ul>
        </div>
      </li>`
  );
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  API.post("/", {
    fields: {
      name: { stringValue: name.value },
      price: { integerValue: price.value },
      weight: { integerValue: weight.value },
      power: { integerValue: power.value },
      id: { stringValue: assetId.value },
    },
  }).then((data) => {
    console.log(data);
    if (data.error) {
      // there was an error
      snackbar.show("Some data is missing.");
      return;
    }

    snackbar.show("Asset added successfully.");

    displayEntry(name.value, price.value, weight.value, power.value, assetId.value);
    render();

    name.value = "";
    price.value = "";
    weight.value = "";
    power.value = "";
    assetId.value = "";
  });
});

const init = () => {
  API.get("/").then((data) => {
    data.documents?.forEach((doc) => {
      const fields = doc.fields;

      console.log(fields);
      
      displayEntry(
        fields.name.stringValue,
        fields.price.integerValue,
        fields.weight.integerValue,
        fields.power.integerValue,
        fields.id.stringValue
      );
    });
    render();
  });
};

let chartInstance = null;
const renderChart = () => {
  chartInstance?.destroy();
  const context = document.querySelector("#app-chart").getContext("2d");

  chartInstance = new Chart(context, {
    type: "bar",
    data: {
      labels: ["Price", "Weight", "Power"],
      datasets: [
        {
          label: "bar chart",
          data: [
            appData.getTotalPrice(),
            appData.getTotalWeight(),
            appData.getTotalPower(),
          ],
          backgroundColor: ["#25AEEE", "#FECD52", "#57D269"],
          borderWidth: 3, // example of other customization
        },
      ],
    },
    options: {
      scales: {
        yAxes: [
          {
            ticks: {
              beginAtZero: true,
            },
          },
        ],
      },
    },
  });
};

const totalStorageCosts = document.querySelector("#total-storage-costs");

const updateTotalStorageCosts = () => {
  totalStorageCosts.textContent = appData.getTotalStorageCosts();
};

const render = () => {
  renderChart();
  updateTotalStorageCosts();
};

init();
