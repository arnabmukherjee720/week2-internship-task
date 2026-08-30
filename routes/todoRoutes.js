import express from "express";
import Todo from "../models/Todo.js";
import protect from "../middleware/authMiddleware.js";
const router=express.Router();router.use(protect);
router.get("/",async(req,res)=>res.json(await Todo.find({user:req.user.id}).sort({createdAt:-1})));
router.post("/",async(req,res)=>{if(!req.body.title)return res.status(400).json({message:"Title is required"});res.status(201).json(await Todo.create({title:req.body.title,user:req.user.id}))});
router.put("/:id",async(req,res)=>{const t=await Todo.findOneAndUpdate({_id:req.params.id,user:req.user.id},req.body,{new:true,runValidators:true});if(!t)return res.status(404).json({message:"Todo not found"});res.json(t)});
router.delete("/:id",async(req,res)=>{const t=await Todo.findOneAndDelete({_id:req.params.id,user:req.user.id});if(!t)return res.status(404).json({message:"Todo not found"});res.json({message:"Todo deleted successfully"})});
export default router;