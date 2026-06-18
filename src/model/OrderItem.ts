import { model, Schema } from 'mongoose';

const OrderItemSchema = new Schema({
    orderId:{
        type: Schema.Types.ObjectId,
        ref: 'Order',
        required: true
    },
    productId: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    productName: {
        type: String,
        required: true
    },
    unitPrice: {
        type: Number,
        required: true,
        min: 0.01
    },
    quantity: {
        type: Number,
        required: true,
        min: 1
    },
    subtotal: {
        type: Number,
        required: true,
        min: 0.01
    }
}, {
    timestamps: true
})

OrderItemSchema.pre('validate', function () {
    this.subtotal = this.unitPrice * this.quantity;
});

OrderItemSchema.index({ orderId: 1, productId: 1 }, { unique: true });
OrderItemSchema.index({ orderId: 1 });

const OrderItem = model('OrderItem', OrderItemSchema);

export default OrderItem;
