const router = require("express").Router();
const { getNetworkData } = require("../controllers/networkController");
router.get("/:instanceId", getNetworkData);
module.exports = router;
