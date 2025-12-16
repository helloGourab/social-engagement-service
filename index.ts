import app from "./src/app.js";

const PORT = process.env.PORT || 4001;

app.listen(PORT, () => {
  console.log(`Engagement service running on port ${PORT}`);
});
