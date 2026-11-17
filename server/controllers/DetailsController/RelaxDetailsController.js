import mongoose from "mongoose";
import Relax from "../../models/Relax.js";

const RelaxDetailsController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        msg: "Invalid Food ID"
      });
    }

    const post = await Relax.findById(id);

    if (!post) {
      return res.status(404).json({
        msg: "Relax Not Found"
      });
    }

    return res.status(200).json({
     post
    });

  } catch (error) {
    console.error("RElax DETAILS ERROR:", error);

    return res.status(500).json({
      msg: "Server error"
    });
  }
};

export default RelaxDetailsController;