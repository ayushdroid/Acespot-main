import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  userId: { 
    type: String, 
    required: true, 
    ref: 'user' 
  },
  userName: { 
    type: String, 
    required: true 
  },
  productId: { 
    type: String, 
    required: true, 
    ref: 'product' 
  },
  rating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  },
  comment: { 
    type: String, 
    required: true,
    maxLength: 1000
  },
  isVerifiedPurchase: { 
    type: Boolean, 
    default: false 
  },
  helpful: { 
    type: Number, 
    default: 0 
  },
  date: { 
    type: Date, 
    default: Date.now 
  },
  status: {
    type: String,
    enum: ['active', 'hidden', 'reported'],
    default: 'active'
  }
}, {
  timestamps: true
});

// Index for efficient queries
reviewSchema.index({ productId: 1, status: 1 });
reviewSchema.index({ userId: 1 });

const Review = mongoose.models.review || mongoose.model('review', reviewSchema);

export default Review;