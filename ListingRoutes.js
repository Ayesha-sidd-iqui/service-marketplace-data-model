const express = require("express");
const router = express.Router();

const { ListingData } = require("./ListningController");

router.post("/insert-listings", ListingData);

module.exports = router;