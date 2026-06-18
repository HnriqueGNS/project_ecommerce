import { model, Schema } from 'mongoose';

const CartItemSchema = new Schema({
    cartId:{
        type: Schema.Types.ObjectId,
        ref: 'Cart',
        required: true
    },
    productId: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
    },
    productName:{
        type: String,
        required: true
    },
    quantity:{
        type: Number,
        required: true,
        min: 1,
        validate: {
            validator: Number.isInteger,
            message: 'A quantidade deve ser um número inteiro.'
        },
        default: 1
    },
}, {
    timestamps: true
})

CartItemSchema.index({ cartId: 1, productId: 1 }, { unique: true });

const CartItem = model('CartItem', CartItemSchema);

export default CartItem;
