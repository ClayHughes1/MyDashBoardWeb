exports.createProfile = async(profile)=>{

    try{

        var FirstName = profile.firstName,
                            LastName = profile.lastName,
                            Phone = profile.phoneNumber,
                            Email = profile.useremail,
                            UserName = profile.useremail,
                            Password = profile.password;

                const response = await fetch(
                `${process.env.DOTNET_API_BASE_URL}/api/createprofile`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        FirstName,
                        LastName,
                        Phone,
                        Email,
                        UserName,
                        Password
                    })
                }
            );
        const profileRes = await response.json();
        return profileRes;
    }
    catch(error){
        console.error(error.response?.data || error.message);

        throw error;
    }

};