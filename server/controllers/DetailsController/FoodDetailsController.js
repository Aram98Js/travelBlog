import mongoose from "mongoose";
import Food from "../../models/Food.js";

const FoodDetailsController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        msg: "Invalid Food ID"
      });
    }

    const post = await Food.findById(id);

    if (!post) {
      return res.status(404).json({
        msg: "Food Not Found"
      });
    }

    return res.status(200).json({
     post
    });

  } catch (error) {
    console.error("FOOD DETAILS ERROR:", error);

    return res.status(500).json({
      msg: "Server error"
    });
  }
};

export default FoodDetailsController;