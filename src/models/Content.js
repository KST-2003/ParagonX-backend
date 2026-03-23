const mongoose = require('mongoose');

const photoSchema = new mongoose.Schema({
  originalUrl:  { type: String, required: true },
  blurredUrl:   { type: String, required: true },
  thumbnailUrl: { type: String },
  width: Number, height: Number,
  isPremium: { type: Boolean, default: false }
});

const contentSchema = new mongoose.Schema({
  title:            { type: String, required: true, trim: true, maxlength: 200 },
  description:      { type: String, maxlength: 2000 },
  narrativeText:    { type: String },
  narrativeSubtitle:{ type: String },
  isLastRelease:    { type: Boolean, default: false },
  creator:          { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  creatorName:      { type: String, required: true },
  creatorAvatar:    { type: String },
  type:             { type: String, enum: ['photo_series','video','story','comic','narrative'], default: 'photo_series' },
  photos:           [photoSchema],
  videoUrl:         String,
  videoThumbnail:   String,
  videoDuration:    String,
  thumbnailUrl:     String,
  coverImage:       String,
  categories:       [{ type: mongoose.Schema.Types.ObjectId, ref: 'Category' }],
  tags:             [String],
  isFree:           { type: Boolean, default: false },
  freePhotoCount:   { type: Number, default: 4 },
  isPremiumSeries:  { type: Boolean, default: false },
  likes:            { type: Number, default: 0 },
  views:            { type: Number, default: 0 },
  isPublished:      { type: Boolean, default: true },
  isNewRelease:     { type: Boolean, default: false },
  isFeatured:       { type: Boolean, default: false },
  isTopRated:       { type: Boolean, default: false },
  scheduledFor:     Date,
}, { timestamps: true });

contentSchema.index({ title: 'text', tags: 'text' });
contentSchema.index({ createdAt: -1 });
contentSchema.index({ isPublished: 1, createdAt: -1 });

module.exports = mongoose.model('Content', contentSchema);
