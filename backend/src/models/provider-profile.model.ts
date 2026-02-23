import mongoose, { Schema } from 'mongoose';
import { KATHMANDU_AREAS, CITY, VERIFICATION_STATUS, PROVIDER_ROLES } from '../config/constants';

const providerProfileSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    city: {
      type: String,
      required: true,
      default: CITY,
      enum: [CITY],
    },
    area: {
      type: String,
      required: true,
      enum: KATHMANDU_AREAS,
    },
    phone: {
      type: String,
      trim: true,
    },
    bio: {
      type: String,
      trim: true,
      maxlength: [1000, 'Bio cannot exceed 1000 characters'],
    },
    active: {
      type: Boolean,
      default: true,
    },
    verificationStatus: {
      type: String,
      enum: Object.values(VERIFICATION_STATUS),
      default: VERIFICATION_STATUS.PENDING,
    },
    fullName: {
      type: String,
      trim: true,
      maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    phoneNumber: {
      type: String,
      trim: true,
    },
    citizenshipNumber: {
      type: String,
      trim: true,
      maxlength: [20, 'Citizenship number cannot exceed 20 characters'],
    },
    serviceRole: {
      type: String,
      enum: PROVIDER_ROLES,
      trim: true,
    },
    citizenshipFrontImage: {
      type: String,
      trim: true,
    },
    citizenshipBackImage: {
      type: String,
      trim: true,
    },
    profileImage: {
      type: String,
      trim: true,
    },
    selfieImage: {
      type: String,
      trim: true,
    },
    address: {
      province: {
        type: String,
        trim: true,
        maxlength: [50, 'Province cannot exceed 50 characters'],
      },
      district: {
        type: String,
        trim: true,
        maxlength: [50, 'District cannot exceed 50 characters'],
      },
      municipality: {
        type: String,
        trim: true,
        maxlength: [100, 'Municipality cannot exceed 100 characters'],
      },
      ward: {
        type: String,
        trim: true,
        maxlength: [10, 'Ward cannot exceed 10 characters'],
      },
      tole: {
        type: String,
        trim: true,
        maxlength: [100, 'Tole cannot exceed 100 characters'],
      },
      street: {
        type: String,
        trim: true,
        maxlength: [100, 'Street cannot exceed 100 characters'],
      },
    },
    verifiedAt: {
      type: Date,
    },
    rejectionReason: {
      type: String,
      trim: true,
      maxlength: [500, 'Rejection reason cannot exceed 500 characters'],
    },
  },
  {
    timestamps: true,
  }
);

providerProfileSchema.index({ userId: 1 });
providerProfileSchema.index({ area: 1, active: 1 });

export const ProviderProfile = mongoose.models.ProviderProfile || mongoose.model('ProviderProfile', providerProfileSchema);
