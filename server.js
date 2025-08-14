import express from "express"
import MissionsRouter from "./routes/missions.js"

const app = express()
const port = 3000

app.use(express.json())
app.use("/missions", MissionsRouter)

app.listen(port, () => {
  console.log(`Military API running on http://localhost:${port}`);
});