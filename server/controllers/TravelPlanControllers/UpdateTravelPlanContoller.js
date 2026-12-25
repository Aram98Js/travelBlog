
import TravelPlan from "../../models/TravelPlan.js";

const UpdateTravelPlanController = async (req, res) => {
  try {
    const user = req.user.id;
    const { id } = req.params;

    const {
      title,
      country,
      city,
      startDate,
      endDate,
      days
    } = req.body;

    const updatedTravelPlan = await TravelPlan.findOneAndUpdate(
      {
        _id: id,
        user
      },
      {
        $set: {
          title,
          country,
          city,
          startDate,
          endDate,
          days
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedTravelPlan) {
      return res.status(404).json({
        msg: "Travel plan not found"
      });
    }

    return res.status(200).json({
      msg: "updated",
      updatedTravelPlan
    });

  } catch (error) {
    console.error("Update Travel Plan Error:", error);

    return res.status(500).json({
      msg: "server error"
    });
  }
};

export default UpdateTravelPlanController;
