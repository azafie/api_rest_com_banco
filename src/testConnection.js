// src/scripts/testConnection.js
import sequelize from "../config/database.js";

async function testDatabase() {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexão com PostgreSQL estabelecida!");

    const [tables] = await sequelize.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);

    console.log(
      "📊 Tabelas no banco:",
      tables.map((t) => t.table_name)
    );
    process.exit(0);
  } catch (error) {
    console.error("❌ Erro:", error.message);
    process.exit(1);
  }
}

testDatabase();
