const axios = require("axios");

const orthanc = axios.create({
    baseURL: process.env.ORTHANC_URL
});

module.exports = orthanc;