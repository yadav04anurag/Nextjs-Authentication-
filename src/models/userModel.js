import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },

  password: {
    type: String,
    required: true,
  },

  isVerified: {
    type: Boolean,
    default: false,
  },

  isAdmin: {
    type: Boolean,
    default: false,
  },

  // For forgot password flow
  forgotPasswordToken: {
    type: String,
    default: null,
  },
  forgotPasswordTokenExpiry: {
    type: Date,
    default: null,
  },

  // For email verification
  verifyToken: {
    type: String,
    default: null,
  },
  verifyTokenExpiry: {
    type: Date,
    default: null,
  },
}, {
  timestamps: true,
});


const User= mongoose.models.users || mongoose.model('users', UserSchema);

export default User;