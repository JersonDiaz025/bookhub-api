import express from "express";
import bookRoutes from "./infrastructure/routes/bookRoutes";

const app = express();
app.use(express.json());

app.use("/books", bookRoutes);

export default app;