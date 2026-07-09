const express = require("express");

const router = express.Router();
const {index,search} = require('../controllers/personinfocontroller');

// const personController =
//     require("../controllers/personinfocontroller");

// router.get(
//     "/",
//     personController.index);

// router.post(
//     "/search",
//     personController.search);

//     router.post(
//     "/person",
//     personController.search);

// Display the page
// router.get("/", personController.index);

// Search for a person
// router.post("/search", (req, res, next) => {
//     console.log("POST /person/search reached");
//     next();
// }, personController.search);
router.post('/search',search);

router.get("/person", (req,res)=>{

    if(!req.session.person)
    {
        return res.sendStatus(404);
    }

    res.json(req.session.person);

});

module.exports = router;