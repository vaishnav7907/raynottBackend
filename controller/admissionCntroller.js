const admissionModel = require("../model/admission");

const createAdmission = async (req, res) => {
  try {
    const {
      studentName,
      gender,
      dateOfBirth,
      bloodGroup,
      aadhaarNumber,
      religion,
      nationality,
      fatherName,
      occupation,
      phoneNumber,
      annualIncome,
      houseName,
      street,
      city,
      district,
      state,
      pincode,
      country,
    } = req.body;

    if (
      !studentName ||
      !gender ||
      !dateOfBirth ||
      !nationality ||
      !fatherName ||
      !phoneNumber ||
      !houseName ||
      !city ||
      !district ||
      !state ||
      !pincode ||
      !country
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields",
      });
    }

    const newAdmission = await admissionModel.create({
      studentName,
      gender,
      dateOfBirth,
      bloodGroup,
      aadhaarNumber,
      religion,
      nationality,
      fatherName,
      occupation,
      phoneNumber,
      annualIncome,
      houseName,
      street,
      city,
      district,
      state,
      pincode,
      country,
    });

    return res.status(201).json({
      success: true,
      message: "Admission application submitted successfully",
      admission: newAdmission,
    });
  } catch (error) {
    console.error("Admission Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit admission application",
    });
  }
};

module.exports=createAdmission
