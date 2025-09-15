const express = require("express");
require("dotenv").config();
const cors = require("cors"); 
const voterRouter = require("./src/router/voter.route.js");
const candidateRouter = require("./src/router/candidate.route.js");
const votesRouter = require("./src/router/vote.route.js");
const resultRouter = require("./src/router/result.route.js");
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());
app.use("/api/voters", voterRouter);
app.use("/api/candidates", candidateRouter);
app.use("/api/votes", votesRouter);
app.use("/api/result", resultRouter);
app.listen(PORT, () => {
  console.log(`Server is running at port ${PORT}`);
});


