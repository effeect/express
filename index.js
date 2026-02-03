// Imports
const express = require("express");
const app = express();
const dotenv = require("dotenv");
const rateLimiter = require("express-rate-limit");
const cors = require("cors");
const { errorHandler } = require("./middleware/errorHandler");

app.set("trust proxy", true);

dotenv.config();
app.use(cors());

// Rate limiter definition
const limiter = rateLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  ipv6Subnet: 56,
});

app.use(limiter);

// Main API Route
// https://stackoverflow.com/questions/10005939/how-do-i-consume-the-json-post-data-in-an-express-application
app.use(express.json());
app.use("/api/conversion", require("./routes/conversion"));
app.use(errorHandler);
const port = 3000;
app.listen(port, () => {
  console.log(`Runningg API on ${port}`);
});
