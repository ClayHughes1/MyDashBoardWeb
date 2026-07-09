const createProfileService =
require("../services/createProfileService");

exports.createProfile = async (req,res)=>{

    try{
        const result =
        await createProfileService.createProfile(req.body);

        res.status(200).json(result);

    }
    catch(error){

        console.error(error);

        res.status(500).json({

            message:"Unable to create profile."

        });

    }

};