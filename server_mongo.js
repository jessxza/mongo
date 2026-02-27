const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');

const app = express();
app.use(cors());
app.use(express.json());

const uri = "mongodb://jessica:DevScope2025@ac-z8xepkb-shard-00-00.ywnuorm.mongodb.net:27017,ac-z8xepkb-shard-00-01.ywnuorm.mongodb.net:27017,ac-z8xepkb-shard-00-02.ywnuorm.mongodb.net:27017/contratos?ssl=true&authSource=admin&retryWrites=true&w=majority";

const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 5000,
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

let db;

async function connectDB() {
  try {
    await client.connect();
    db = client.db("contratos");
    console.log("Ligado ao MongoDB Atlas");
  } catch (error) {
    console.error("Erro ao ligar ao MongoDB:", error);
    process.exit(1);
  }
}

app.get('/api/contratos', async (req, res) => {
  try {
    const contratos = await db
      .collection("contratos")
      .find({})
      .sort({ datapublicacao: -1 })
      .toArray();

    res.json(contratos);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

async function startServer() {
  await connectDB();

  app.listen(3001, () => {
    console.log('API MongoDB a correr em http://localhost:3001');
  });
}

startServer();