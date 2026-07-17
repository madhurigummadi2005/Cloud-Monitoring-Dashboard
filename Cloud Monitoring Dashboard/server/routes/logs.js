const router = require("express").Router();
const { getLogs, getLogEvents } = require("../controllers/logsController");
router.get("/", getLogs);
router.get("/:groupName/events", getLogEvents);
module.exports = router;
