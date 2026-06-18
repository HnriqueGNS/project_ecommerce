import { model, Schema } from 'mongoose';
import { UserRole } from '../enums/user-role.enum';

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        select: false,
    },
    role:{
        type: String,
        enum: Object.values(UserRole),
        required: true,
        default: UserRole.CUSTOMER
    },
}, {
    timestamps: true,
})

const User = model('User', userSchema);

export default User;