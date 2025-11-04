import Customer from "../models/Customer.js";

class CustomersController {
  // LISTAR TODOS - GET /customers
  async index(req, res) {
    try {
      console.log("🔍 Buscando todos os clientes...");
      const customers = await Customer.findAll();
      console.log(`✅ Encontrados ${customers.length} clientes`);
      return res.json(customers);
    } catch (error) {
      console.error("❌ ERRO ao listar clientes:", error);
      return res.status(500).json({
        error: "Erro ao buscar clientes",
        details: error.message,
      });
    }
  }

  // BUSCAR POR ID - GET /customers/:id
  async show(req, res) {
    try {
      console.log("🔍 Buscando cliente ID:", req.params.id);
      const customer = await Customer.findByPk(req.params.id);

      if (!customer) {
        console.log("❌ Cliente não encontrado");
        return res.status(404).json({ message: "Cliente não encontrado" });
      }

      console.log("✅ Cliente encontrado:", customer.toJSON());
      return res.json(customer);
    } catch (error) {
      console.error("❌ ERRO ao buscar cliente:", error);
      return res.status(500).json({ error: "Erro ao buscar cliente" });
    }
  }

  // CRIAR - POST /customers
  async create(req, res) {
    try {
      console.log("📝 Criando novo cliente:", req.body);
      const { name, email, status } = req.body;

      const customer = await Customer.create({
        name,
        email,
        status: status || "ACTIVE",
      });

      console.log("✅ Cliente criado:", customer.toJSON());
      return res.status(201).json(customer);
    } catch (error) {
      console.error("❌ ERRO ao criar cliente:", error);

      if (error.name === "SequelizeUniqueConstraintError") {
        return res.status(400).json({ error: "Email já está em uso" });
      }

      return res.status(500).json({
        error: "Erro ao criar cliente",
        details: error.message,
      });
    }
  }

  // ATUALIZAR - PUT /customers/:id
  async update(req, res) {
    try {
      console.log("📝 Atualizando cliente ID:", req.params.id);
      const customer = await Customer.findByPk(req.params.id);

      if (!customer) {
        return res.status(404).json({ message: "Cliente não encontrado" });
      }

      const { name, email, status } = req.body;
      await customer.update({
        name: name || customer.name,
        email: email || customer.email,
        status: status || customer.status,
      });

      console.log("✅ Cliente atualizado:", customer.toJSON());
      return res.json(customer);
    } catch (error) {
      console.error("❌ ERRO ao atualizar cliente:", error);
      return res.status(500).json({ error: "Erro ao atualizar cliente" });
    }
  }

  // DELETAR - DELETE /customers/:id
  async destroy(req, res) {
    try {
      console.log("🗑️ Deletando cliente ID:", req.params.id);
      const customer = await Customer.findByPk(req.params.id);

      if (!customer) {
        return res.status(404).json({ error: "Cliente não encontrado" });
      }

      await customer.destroy();
      console.log("✅ Cliente deletado");
      return res.json({ message: "Cliente removido com sucesso" });
    } catch (error) {
      console.error("❌ ERRO ao deletar cliente:", error);
      return res.status(500).json({ error: "Erro ao remover cliente" });
    }
  }
}

export default new CustomersController();
