import { model, Schema } from 'mongoose';
import { OrderStatus } from '../enums/order-status.enum';
import { PaymentStatus } from '../enums/payment-status.enum';

const OrderSchema = new Schema({
    userId:{
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    addressId:{
        type: Schema.Types.ObjectId,
        ref: 'Address',
        required: true
    },
    status:{
        type: String,
        enum: Object.values(OrderStatus),
        default: OrderStatus.CREATED
    },
    paymentStatus:{
        type: String,
        enum: Object.values(PaymentStatus),
        default: PaymentStatus.PENDING
    },
    total:{
        type: Number,
        required: true,
        min: 0
    }
}, {
    timestamps: true
})

const Order = model('Order', OrderSchema);

export default Order;