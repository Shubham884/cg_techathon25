const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const routes = require("./routes");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use("/onboarding", routes);

const port = process.env.PORT || 4100;
app.listen(port, () => console.log(`Onboarding service listening on ${port}`));
