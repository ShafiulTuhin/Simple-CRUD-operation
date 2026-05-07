const express = require("express");
const app = express();
const port = process.env.PORT || 5000;
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const uri =
  "mongodb://Simple-CRUD-User:lJoZ2ApjjSvBMaQ3@ac-bzlzklf-shard-00-00.e7svk8e.mongodb.net:27017,ac-bzlzklf-shard-00-01.e7svk8e.mongodb.net:27017,ac-bzlzklf-shard-00-02.e7svk8e.mongodb.net:27017/?ssl=true&replicaSet=atlas-7vzeh1-shard-0&authSource=admin&appName=Cluster0";

// middleware
app.use(cors());
app.use(express.json());

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();
    const db = client.db("simpleCrud");
    const userCollections = db.collection("users");

    app.get("/users", async (req, res) => {
      const cursor = userCollections.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    app.get("/users/:id", async (req, res) => {
      const id = req.params.id;
      const query = {
        _id: new ObjectId(id),
      };
      const user = await userCollections.findOne(query);
      res.send(user);
    });

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!",
    );
  } catch (error) {
    console.error(error);
  }
}
run().catch(console.dir);

// Simple-CRUD-User
// lJoZ2ApjjSvBMaQ3

app.get("/", (req, res) => {
  res.send("Simple CRUD server");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
