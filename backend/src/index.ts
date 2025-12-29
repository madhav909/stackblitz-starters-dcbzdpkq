import express from "express";
import cors from "cors";
import chatRoutes from "./routes/chat";
import "./db";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/chat", chatRoutes);

app.listen(3001, () => {
  console.log("Backend running on port 3001");
});
