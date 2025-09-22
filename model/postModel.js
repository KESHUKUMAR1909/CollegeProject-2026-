const mongoose = require('mongoose');
const User = require('./userModel.js');

const postSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    content: {
        type: String,
        required: true,
    },
    mediaUrl: {      
        type: String, 
    },
    mediaType: {         
        type: String,
    },
    hashtags: {
        type: [String], 
        default: []
    },
    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    ],
    comments: [
        {
            user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User'
            },
            text: {
                type: String,
                required: true
            },
            createdAt: {
                type: Date,
                default: Date.now
            }
        }
    ],
    shares: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    ]
}, { timestamps: true }); // adds createdAt & updatedAt

const Post = mongoose.model('Post', postSchema);

module.exports = Post;
