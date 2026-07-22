"use strict";

// import { createOrder } from "./../../controllers/orderController.js";

const ordersList = document.querySelector(".orders-list");
const adaugaComandaBtn = document.getElementById("adauga-comanda-btn");
const insertOrderForm = document.getElementById("insert-order-form");
const searchForm = document.getElementById("search-form");

// let ordersNumber;
// let page = 1;
// let limit = 5;
// let allResults;

const renderOrders = function (data, location) {
  ordersList.innerHTML = "";
  data.forEach((order) => {
    const incarcareData = new Date(
      order.comanda.incarcare.data,
    ).toLocaleDateString("RO-ro");
    const descarcareData = new Date(
      order.comanda.descarcare.data,
    ).toLocaleDateString("RO-ro");
    const html = `
        <li class="order" data-id="${order._id}">
        <header class="order__header">
          <button class="order__toggle">
            <i class="fa-solid fa-chevron-right"></i>
          </button>
          <span class="order__client">${order.comanda.client}</span>
          <span class="order__ct">🚚 ${order.ansamblu.ct}</span>
          <span class="symbol">/</span>
          <span class="order__sr">${order.ansamblu.sr}</span>
          <span class="order__sofer">👤 ${order.ansamblu.sofer1}</span>
          <span class="order__incarcare">📍 ${order.comanda.incarcare.locatie}</span>
          <span class="symbol">→</span>
          <span class="order__descarcare">${order.comanda.descarcare.locatie}</span>
          <span class="order__data_inc">🕝 ${incarcareData} ${order.comanda.incarcare.ora}</span>
          <span class="symbol">→</span>
          <span class="order__data_desc">${descarcareData} ${order.comanda.descarcare.ora}</span>
          <span class="order__pret">💵 ${order.comanda.pret.valoare} ${order.comanda.pret.moneda} </span>
          <button class="order__menu">⋮</button>
        </header>
        <div class="order__details"></div>
      </li>
      `;
    location.insertAdjacentHTML("beforeend", html);
  });
};

// (async () => {
//   const res = await fetch(`/api/v1/orders`);
//   const data = await res.json();
//   allResults = data.results;
//   console.log(allResults);
// })();

const loadOrders = async function (path, params) {
  try {
    const res = await fetch(`${path}${params}`);
    const data = await res.json();
    console.log(data);
    renderOrders(data.data.orders, ordersList);
    console.log(data);
    // ordersNumber = +data.results;
  } catch (err) {
    console.log(err);
  }
};

console.log(document.location);

window.addEventListener(
  "DOMContentLoaded",
  loadOrders("/api/v1/orders/", window.location.search),
);
insertOrderForm.addEventListener("submit", async (e) => {
  // e.preventDefault();

  const formData = new FormData(insertOrderForm);

  const formObj = Object.fromEntries(formData.entries());
  // console.log(formObj);
  const formatedObj = {
    ansamblu: {
      ct: formObj["ct"],
      sr: formObj["sr"],
      sofer1: formObj["sofer1"],
    },
    comanda: {
      client: formObj["client"],
      incarcare: {
        ref: formObj["reference"],
        data: formObj["data-incarcare"],
        ora: formObj["slot-incarcare"],
        locatie: formObj["incarcare1"],
        status: "nedefinit",
        info: "nedefinit",
      },
      descarcare: {
        ref: formObj["reference"],
        data: formObj["data-descarcare"],
        ora: formObj["slot-descarcare"],
        locatie: formObj["descarcare1"],
        status: "nedefinit",
        info: "nedefinit",
      },
      pret: {
        valoare: Number(formObj["price"]),
        moneda: formObj["currency"],
      },
    },
    km: {
      gol: Number(formObj["km-gol"]),
      plin: Number(formObj["km-plin"]),
      rata: Number(formObj["pret-per-km"]),
    },
  };

  const json = JSON.stringify(formatedObj);
  // console.log(json);
  await fetch("api/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: json,
  });
});

searchForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(searchForm);
  const formObj = Object.fromEntries(formData);
  let formStr = "/?";
  for (const [key, value] of Object.entries(formObj)) {
    formStr += `${key}=${value}&`;
  }
  const searchQuery = formStr.slice(0, formStr.length - 1);
  window.location.query = searchQuery;

  const orders = await fetch(`/api/v1/orders${searchQuery}`);
  const data = await orders.json();
  // ordersNumber = +data.results;
  console.log(ordersList);
  ordersList.innerHTML = "";
  console.log(data);
  renderOrders(data.data.orders, ordersList);
});
