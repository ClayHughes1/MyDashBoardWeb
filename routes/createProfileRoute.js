const express = require("express");

const router = express.Router();

const createProfileController =
require("../controllers/createProfileController");

router.get("/", (req,res)=>{

    res.sendFile("createProfile.html",{
        root:"./views"
    });

});

router.post(
    "/",
    createProfileController.createProfile
);

module.exports = router;