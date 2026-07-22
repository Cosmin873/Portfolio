import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  ansamblu: {
    ct: {
      type: String,
      required: [true, "Te rog selecteaza un cap tractor"],
      trim: true,
    },
    sr: {
      type: String,
      required: [true, "Te rog selecteaza o semiremorca"],
      trim: true,
    },
    sofer1: {
      type: String,
      required: [true, "Te rog selecteaza un sofer"],
      trim: true,
    },
    sofer2: String,
  },
  comanda: {
    client: {
      type: String,
      required: [true, "Te rog selecteaza un client"],
    },
    incarcare: {
      ref: {
        type: String,
        required: [true, "Comanda are nevoie de referinta de incarcare"],
      },
      data: {
        type: Date,
        required: [true, "Comanda are nevoie de o data de incarcare"],
      },
      ora: String,
      locatie: String,
      status: String,
      info: String,
    },
    descarcare: {
      ref: String,
      data: Date,
      ora: String,
      locatie: String,
      status: String,
      info: String,
    },
    pret: {
      valoare: Number,
      moneda: String,
    },
  },
  km: {
    gol: Number,
    plin: Number,
    rata: Number,
  },
});

const Order = new mongoose.model("Order", orderSchema);

export { Order };
