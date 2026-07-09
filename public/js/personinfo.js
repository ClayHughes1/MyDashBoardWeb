// const loadCurrent = require('../js/site.js');

import { loadCurrentUser } from "./site";

const form =
    document.getElementById("searchForm");

const profile =
    document.getElementById("personInfo");

const message =
    document.getElementById("message");

const regex =
    /^[A-Za-z '-]+$/;

form.addEventListener(
    "submit",
    searchPerson);

["firstName", "middleName", "lastName"].forEach(id => {
    document.getElementById(id).addEventListener("input", e => {
        e.target.value = e.target.value.replace(/[^A-Za-z' -]/g, "");
    });
});


async function searchPerson(e){
    try{
   e.preventDefault();

    profile.style.display="none";

    message.innerHTML="";

    const first =
        document.getElementById("firstName").value.trim();

    const middle =
        document.getElementById("middleName").value.trim();

    const last =
        document.getElementById("lastName").value.trim();

    if(
        !regex.test(first) ||
        !regex.test(middle) ||
        !regex.test(last))
    {
        message.innerHTML =
            "Names may only contain letters, spaces, apostrophes, and hyphens.";

        return;
    }

     const response =
        await fetch("../search",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                firstname:first,
                middlename:middle,
                lastname:last
            })
        });

    if(response.status==404){

        message.innerHTML=
            "No profile was found matching the supplied information.";

        return;
    }

    if(!response.ok){

        message.innerHTML=
            "An unexpected error occurred.";

        return;
    }

    const person =
        await response.json();
    //populatePerson(person);

    if(person != null)
    {
        window.location.href = "/profileinfo";
    }

    // profile.style.display="block";
}catch(e)
{
    alert(e);
}
}

