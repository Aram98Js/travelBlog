
import mongoose from 'mongoose';

const TravelPlanSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        country: {
            type: String,
            required: true,
            trim: true
        },

        city: {
            type: String,
            required: true,
            trim: true
        },

        startDate: {
            type: Date,
            required: true
        },

        endDate: {
            type: Date,
            required: true
        },

        days: [
            {
                dayNumber: {
                    type: Number,
                    required: true
                },

                date: {
                    type: Date,
                    required: true
                },

                places: [
                    {
                        name: {
                            type: String,
                            required: true
                        },

                        address: {
                            type: String,
                            default: ""
                        },

                        post: {
                            type: mongoose.Schema.Types.ObjectId,
                            ref: "Travel",
                            default: null
                        }
                    }
                ]
            }
        ]
    },
    {
        timestamps: true
    }
);

const TravelPlan = mongoose.model("TravelPlan", TravelPlanSchema);

export default TravelPlan;
