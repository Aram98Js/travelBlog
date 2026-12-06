
import ActivityModel from "../models/Activity.js";
import Travel from "../models/Travel.js";
import notificationModel from "../models/Notification.js";
import User from "../models/User.js";

const addTravelAction = async (req, res) => {
  try {
    const {
      title,
      short_description,
      price,
      description,
      location,
      rating
    } = req.body;

    // 1. Ստանում ենք location օբյեկտը
    const locationData = JSON.parse(location || "{}");

    // 2. Պատրաստում ենք Nominatim-ի հարցումը
    const params = new URLSearchParams({
      q: `${locationData.city}, ${locationData.country}`,
      format: "jsonv2",
      limit: "1"
    });

    // 3. Հարցում ենք ուղարկում Nominatim-ին
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?${params}`,
      {
        headers: {
          "User-Agent": "PutevyeZametki/1.0"
        }
      }
    );

    if (!response.ok) {
      throw new Error("Nominatim API request failed");
    }

    const coordinates = await response.json();

    // 4. Ստուգում ենք՝ գտնվե՞լ է վայրը
    if (!coordinates.length) {
      return res.status(400).json({
        msg: "Location not found"
      });
    }

    // 5. Ստանում ենք կոորդինատները
    const latitude = Number(coordinates[0].lat);
    const longitude = Number(coordinates[0].lon);

    // 6. Ավելացնում ենք location օբյեկտին
    locationData.latitude = latitude;
    locationData.longitude = longitude;

    // 7. Պատրաստում ենք Travel-ը
    const newTravel = {
      user: req.user.id,
      title,
      short_description,
      description,
      price,
      image: req.file ? req.file.path : "",
      location: locationData,
      rating: Number(rating)
    };

    // 8. Պահպանում ենք MongoDB-ում
    const outputTravel = await Travel.create(newTravel);

    // 9. Ստեղծում ենք Activity
    const activityOutPut = await ActivityModel.create({
      action: "Created",
      type: "Travel",
      title: outputTravel.title
    });

    // 10. Ստանում ենք օգտատերերին
    const users = await User.find();

    // 11. Ստեղծում ենք ծանուցումները
    await Promise.all(
      users.map(async (user) => {
        return notificationModel.create({
          user: user._id,
          sender: req.user.id,
          postType: "Travel",
          message: `${req.user.username} Added a new Travel post: ${outputTravel.title}`,
          type: "admin"
        });
      })
    );

    return res.status(201).json({
      outputTravel,
      activityOutPut
    });

  } catch (error) {
    console.error("ADD TRAVEL ERROR:", error);

    return res.status(500).json({
      msg: error.message
    });
  }
};

export default addTravelAction;
