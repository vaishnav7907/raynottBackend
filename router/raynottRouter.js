const express= require("express")
const createAdmission = require("../controller/admissionCntroller")

const router= express.Router()


router.post("/admission",createAdmission)

module.exports= router