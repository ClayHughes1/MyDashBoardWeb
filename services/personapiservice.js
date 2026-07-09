class PersonApiService {

    constructor() {
        this.apiUrl = "http://localhost:5005/api/personinfo";
    }

    async getPerson(firstName, middleName, lastName) {
        console.log("in getPerson function about to send to the web api");
        //For testing
        var FirstName = firstName, MiddleName = middleName, LastName = lastName;
        console.log(firstName,'" "',middleName," ",lastName);

        try {
           
            console.log(`${process.env.DOTNET_API_BASE_URL}/api/personbyfullname`, "  ", firstName, " ",middleName, " ", lastName);
            const response = await fetch(
                `${process.env.DOTNET_API_BASE_URL}/api/personbyfullname`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        FirstName,
                        MiddleName,
                        LastName
                    })
                }
            );


            const person = await response.json();

            // console.log("Person returned:");
            // console.log(person);

            return person;

        }
        catch (err) {

            console.error(err.message);
            console.log("Error........  ",err.message);
            return null;
        }
    }


//     const axios = require("axios");

// class PersonApiService {

//     constructor() {
//         this.apiUrl = "http://localhost:8080/api/personinfo";
//     }

//     async getProfile() {

//         const [
//             person,
//             competencies,
//             education,
//             expertise,
//             technologies
//         ] = await Promise.all([
//             axios.get(`${this.apiUrl}/profile`),
//             axios.get(`${this.apiUrl}/corecompetencies`),
//             axios.get(`${this.apiUrl}/education`),
//             axios.get(`${this.apiUrl}/technicalexpertise`),
//             axios.get(`${this.apiUrl}/technologyexperience`)
//         ]);

//         return {
//             person: person.data,
//             coreCompetencies: competencies.data,
//             education: education.data,
//             technicalExpertise: expertise.data,
//             technologyExperience: technologies.data
//         };
//     }
// }

// module.exports = new PersonApiService();
}

module.exports = new PersonApiService();