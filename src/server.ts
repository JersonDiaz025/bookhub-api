import app from "./app";

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`BookHub API corriendo en http://localhost:${PORT}`);
});