// yaha pe hum apne database ka schema likhege ki jisme hum kya kya data store karenge notes ke andar.

import mongoose from 'mongoose';

const noteschema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true
    },
    content:{
        type:String,
        required:true,
        trim:true
    }
},{
    timestamps:true
}
)

const Note=mongoose.model("Note",noteschema); //jo yeh note hai woh ik database model hai jisme humne noteschema ko pass kiya hai.

export default Note; // yeh humne model ko export kar diya taaki use hum apne controllers me kar sake.
