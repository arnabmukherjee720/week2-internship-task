import express from "express";
import Note from "../models/Note.js";
import protect from "../middleware/authMiddleware.js";
const router=express.Router();router.use(protect);
router.get("/",async(req,res)=>res.json(await Note.find({user:req.user.id}).sort({updatedAt:-1})));
router.post("/",async(req,res)=>{const{title,content}=req.body;if(!title||!content)return res.status(400).json({message:"Title and content are required"});res.status(201).json(await Note.create({title,content,user:req.user.id}))});
router.put("/:id",async(req,res)=>{const n=await Note.findOneAndUpdate({_id:req.params.id,user:req.user.id},req.body,{new:true,runValidators:true});if(!n)return res.status(404).json({message:"Note not found"});res.json(n)});
router.delete("/:id",async(req,res)=>{const n=await Note.findOneAndDelete({_id:req.params.id,user:req.user.id});if(!n)return res.status(404).json({message:"Note not found"});res.json({message:"Note deleted successfully"})});
export default router;