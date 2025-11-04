import { Router } from "express";
import customer from "./app/controllers/CustomersController.js";
import path from "path";

// Cria uma instância de Router
const routes = Router();

// Rota para a página principal
routes.get("/", (req, res) => {
  res.sendFile(path.resolve("public", "index.html"));
});

// Rotas do CustomersController usando arrow functions para manter o contexto
routes.get("/customers", (req, res) => customer.index(req, res));
routes.get("/customers/:id", (req, res) => customer.show(req, res));
routes.post("/customers", (req, res) => customer.create(req, res));
routes.put("/customers/:id", (req, res) => customer.update(req, res));
routes.delete("/customers/:id", (req, res) => customer.destroy(req, res));

// Exporta as rotas para app.js
export default routes;
