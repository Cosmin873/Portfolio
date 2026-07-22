import View from "./View.js";

class orderView extends View {
  // _parentEl = document.querySelector(".orders__container");
  reset() {}

  render(data, container) {
    console.log("merge");
    data.forEach((el) => {
      const html = `
        <article class="order" data-id="${order._id}">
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
          <span class="order__data_inc">${order.comanda.incarcare.data} ${order.comanda.incarcare.ora}</span>
          <span class="symbol">→</span>
          <span class="order__data_desc">${order.comanda.descarcare.data} ${order.comanda.descarcare.ora}</span>
          <span class="order__pret">${order.comanda.pret.valoare} ${order.comanda.pret.moneda} </span>
          <button class="order__menu">⋮</button>
        </header>
        <div class="order__details"></div>
      </article>
      `;
      container.insertAdjacentHTML("beforeend", html);
    });
  }
}

export default new orderView();
