const express = require("express");
const {
 getResults,getWinners
} = require("../controller/result.controller");

const router = express.Router();

router.get("/",getResults );
router.get("/winner", getWinners);
module.exports = router;
