import { model, Schema } from 'mongoose';
import { AddressLabel } from '../enums/AddressLabel.enum';
import { CountryCode } from '../enums/CountryCode.enum';

const AddressSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    label:{
        type: String,
        trim: true,
        enum: Object.values(AddressLabel),
        required: false
    },
    zip: {
        type: String,
        required: true
    },
    street: {
        type: String,
        required: true,
        trim: true
    },
    number: {
        type: String,
        required: true
    },
    district: {
        type: String,
        required: true,
        trim: true
    },
    city: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    country: {
        type: String,
        enum: Object.values(CountryCode),
        default: CountryCode.BR
    },
    complement: {
        type: String,
        required: false
    },
    isDefault: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
})

const Address = model('Address', AddressSchema);

export default Address;