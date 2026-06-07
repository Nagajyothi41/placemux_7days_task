const express =
require("express");

const router =
express.Router();

const {
createProfile,
getProfile
}
=
require("../controllers/profileController");

router.post(
"/",
createProfile
);

router.get(
"/",
getProfile
);

module.exports=router;