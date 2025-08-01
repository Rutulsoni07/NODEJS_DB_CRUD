const express = require("express");
const products = require("./controllers");

const routes = express.Router();

//read
routes.get("/", products.getAll);

//2. read one-
routes.get("/:index", products.getOne);

//3.create-
routes.post("/", products.createOne);

//4. update-
routes.put("/:index", products.updateOne);

//5. delete-
routes.delete("/:index", products.deleteOne);

module.exports = routes;
