require("dotenv").config();
const express = require("express");
const cors = require("cors");

const dashboardRoutes = require("./routes/dashboard");
const ec2Routes = require("./routes/ec2");
const cloudwatchRoutes = require("./routes/cloudwatch");
const lambdaRoutes = require("./routes/lambda");
const storageRoutes = require("./routes/storage");
const networkRoutes = require("./routes/network");
const logsRoutes = require("./routes/logs");
const { errorHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/dashboard", dashboardRoutes);
app.use("/api/ec2", ec2Routes);
app.use("/api/cloudwatch", cloudwatchRoutes);
app.use("/api/lambda", lambdaRoutes);
app.use("/api/storage", storageRoutes);
app.use("/api/network", networkRoutes);
app.use("/api/logs", logsRoutes);

app.get("/api/health", (req, res) => res.json({ status: "ok", timestamp: new Date().toISOString() }));

app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
