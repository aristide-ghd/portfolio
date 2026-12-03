import mongoose, { Schema, Document } from "mongoose"

export interface IMessage extends Document {
    name: string
    email: string
    subject: string
    message: string
    createdAt: Date
}

const MessageSchema: Schema = new Schema({
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    subject: { type: String, required: true, trim: true, maxlength: 200 },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    createdAt: { type: Date, default: Date.now },
})

export default mongoose.models.Message || mongoose.model<IMessage>("Message", MessageSchema)
