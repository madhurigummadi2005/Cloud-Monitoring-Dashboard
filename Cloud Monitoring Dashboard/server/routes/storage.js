const router = require("express").Router();
const { getBuckets, getBucketMetrics } = require("../controllers/storageController");
router.get("/", getBuckets);
router.get("/:name/metrics", getBucketMetrics);
module.exports = router;
