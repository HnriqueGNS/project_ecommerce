import { model, Schema } from 'mongoose';

const CartSchema = new Schema({
    userId:{
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    status: {
        type: String,
        enum: ['active', 'completed'],
        default: 'active'
    },
}, {
    timestamps: true
})

const Cart = model('Cart', CartSchema);

export default Cart;