const router = require("express").Router();
const { getFunctions, getFunctionMetrics } = require("../controllers/lambdaController");
router.get("/", getFunctions);
router.get("/:name/metrics", getFunctionMetrics);
module.exports = router;
