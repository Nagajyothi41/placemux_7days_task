const express =
require("express");

const router =
express.Router();

const {
getResult
}
=
require(
"../controllers/resultController"
);

router.get(
"/:userId",
getResult
);

module.exports =
router;