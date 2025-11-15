const express = require('express');
const router = express.Router();
const ownerModel = require("../models/owners-model");
const bcrypt = require("bcrypt");

if(process.env.NODE_ENV === "development"){
    router.post("/create", async function(req, res){
        try {
            let owners = await ownerModel.find();
            if(owners.length > 0){
                return res.status(503).send("You don't have permission to create a new owner.");
            }
            
            let { fullname, email, password } = req.body;
            if(!fullname || !email || !password){
                return res.status(400).send("All fields are required.");
            }
            
            // Hash password
            const salt = await bcrypt.genSalt(10);
            const hash = await bcrypt.hash(password, salt);
            
            let createdOwner = await ownerModel.create({
                fullname,
                email,
                password: hash
            });
            
            res.status(201).send(createdOwner);
        } catch(err) {
            console.log(err);
            res.status(500).send("Server error");
        }
    });
}
router.get("/admin", function(req, res){
let success=req.flash("success")
    res.render("createProduct",{success});
});



module.exports = router;
