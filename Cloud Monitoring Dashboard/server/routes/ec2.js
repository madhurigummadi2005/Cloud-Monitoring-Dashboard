const router = require("express").Router();
const { getInstances } = require("../controllers/ec2Controller");
router.get("/", getInstances);
module.exports = router;
