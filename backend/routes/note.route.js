// route isi liye bna rhe hai taki hum apne different endpoints ko alag alag files me manage kr ske.aur ye backend ka ek part hai jaha pe hum apne note se related saare routes define krenge.
import express from 'express';
import { createNote, getNotes , deleteNote , updateNote} from '../controllers/note.controller.js';
const router=express.Router();

router.get("/test", (req, res) => {
  res.send("✅ Note routes are working!");
});

router.post("/create-note", createNote);   //jab bhi koi post request aayegi "/" path pe to ye createNote function call hoga.
router.get("/get-notes",getNotes);
router.put("/update-note/:id", updateNote);
router.delete("/delete-note/:id", deleteNote);
export default router;    //export krte hai taki isse hum apne index.js me use kar ske.