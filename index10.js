const axios = require("axios");

async function(){
    const response = axios.get("url");
    console.log(response.data);
}