const mongoose = require('mongoose');

const TrainSchema = new mongoose.Schema({
    trainNumber: {
        type: String,
        required: true
    },
    trainName: {
        type: String,
        required: true
    },
    source: {
        type: String,
        required: true
    },
    destination: {
        type: String,
        required: true
    },
    departureTime: {
        type: String,
        required: true
    },
    arrivalTime: {
        type: String,
        required: true
    },
    duration: {
        type: String,
        required: true
    },
    availableSeats: {
        type: Number,
        required: true
    },
    price: {  
        type: Number,
        required: true
    }
});
module.exports = mongoose.model('Trains', TrainSchema);