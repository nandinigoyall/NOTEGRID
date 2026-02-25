//controller bana rhe hai jo ki backend ka ek part hai.jaha pe hum apne note se related logic likhenge.
// export isi liye krr rhe hai taki hum is function ko apne routes me use kar ske.
import Note from '../models/notes.model.js';
export const createNote = async(req, res) => {
    try{
        const {title, content}  = req.body;   //req.body se hum request ke body me jo data aaya hai use le rhe hai.
        if(!title || !content){
            return res.status(400).json({   //400 ka matlab bad request.
                message:"Title and content are required"});

    }
     const newNote = new Note({title,content})
     await newNote.save();  //yeh line note ko database me save kar degi.
     res.status(201).json(newNote);  //201 ka matlab resource created successfully.
}catch (error) {
    res.status(500).json({message:error.message})

    }
}


export const getNotes = async(req, res) => {
    try{
        const notes = await Note.find().sort({createdAt:-1})  //-1 ka matlab descending order me sort karna.
        res.status(200).json(notes);  //200 ka matlab ok.
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const updateNote=async(req,res)=>{
    try {
        const {title,content}=req.body;
        const updatedNote= await Note.findByIdAndUpdate(req.params.id,{title,content},{new:true})
        if(!updatedNote){
            return res.status(404).json({message:"Note not updated"})
        }
        res.status(200).json(updatedNote)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const deleteNote=async(req,res)=>{
    try {
        const deletedNote= await Note.findByIdAndDelete(req.params.id)
        if(!deletedNote){
            return res.status(404).json({message:"Note not found"})
        }
        res.status(200).json({message:"Note deleted successfully"})
    } catch (error) {
         res.status(500).json({message:error.message})
    }
}