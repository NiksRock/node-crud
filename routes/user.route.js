const express =require("express")
const router=express.Router()
 
router.route("/:id").get((req,res)=>{
res.send("Node User Get")
}).delete((req,res)=>{
res.send("Delete request")
})
module.exports= router;