const personService = require("../services/personapiservice");
const path = require('path');

async function index(req, res) {

    try {

        const person =
            await personService.getPerson(
                "John",
                "Allen",
                "Smith");

        res.sendFile(path.join(__dirname, "../views/personinfo.html"));

    }
    catch (err) {

        console.error(err);

        res.status(500).send(err.message);

    }

}

async function search(req,res){
    console.log("In the personinfo controller search function");
    const {firstname,middlename,lastname } = req.body;

    try{

        const person =
            await personService.getPerson(

                req.body.firstname,

                req.body.middlename,

                req.body.lastname);

        if(person==null){
            console.log("Person not founc");
            return res.status(404).json({
                success: true,
                message: "Person information not found."
            });
        }

        console.log("In the controller. The person object ",person);
        req.session.person = person;
console.log("the person session object...   ",req.session.person);

        // if(response.ok)
        // {
        //     window.location.href = "/personinfo.html";
        // }
        res.json(person);

    }
    catch(err){

        console.log(err);

        res.sendStatus(500);

    }

}

module.exports = {index,search};