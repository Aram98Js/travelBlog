import express from 'express'
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import cors from 'cors'
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import morgan from 'morgan';
import User from './models/User.js';
import Relax from './models/Relax.js';
import Food from './models/Food.js';
import Travel from './models/Travel.js'
import dotenv from "dotenv";
import authMiddleWare from './auth/authMiddleware.js';
import adminMiddleware from './auth/adminMiddleware.js';
import routerDashBoard from './routers/dashboardRoutes.js';
import admin_router from './routers/adminRoutes.js';
import routerFoodAdd from './routers/addFoodRoutes.js';
import upload from './middleware/upload.js';
import routerFoodDelete from './routers/foodRoutes.js';
import routerRelaxDelete from './routers/relaxRoutes.js';
import routerRelaxAdd from './routers/addRelaxRoutes.js';
import routerTravelAdd from './routers/addTravelRoutes.js';
import routerTravelDelete from './routers/travelRoutes.js';
import routerTravelPatch from "./routers/patchTravelRoutes.js"
import routerFoodPatch from './routers/patchFoodRoutes.js';
import routerRelaxPatch from './routers/patchRelaxRoutes.js';
import routerTravelLikePatch from './routers/LikeRoutesTravel.js';
import routerFoodLikePatch from './routers/likeRoutesFood.js';
import routerRelaxLikePatch from './routers/likeRoutesRelax.js';
import { loginValidator, registerValidator } from './validators/authValidator.js';
import validate from './middleware/validate.js';
import commentRouter from './routers/commentRoutes.js';
import commentModel from './models/comment.js';
import patchCountRouter from './routers/PatchCountRoutes.js';
import NotificationModel from './models/Notification.js';
import saveModel from './models/SavePosts.js';
import updateCommentRouter from './routers/updateCommentCountRoutes.js';
import authMiddleware from './auth/authMiddleware.js';
import optionalAuthMiddleware from './auth/optionalAuthMiddleware.js';
import settingModel from './models/SettingsSchema.js';
import ai from './config/gemini.js';

import violationUser from './models/violationUsers.js';
import natureRouter from './routers/relaxRoute/natureRoute.js';
import weekendRouter from './routers/relaxRoute/weekendRoute.js';
import spaRouter from './routers/relaxRoute/spaRoute.js';
import familyRouter from './routers/relaxRoute/familyRoute.js';
import googleAouthRouter from './routers/googleAuthRoute.js';
import { getReviewRouter, reviewRouter } from './routers/reviewRoutes.js';
import getPostDetailRouter from './routers/getPostDetailsRoutes.js';
import SavedPlace from './models/SavedPlace.js';
import profileStatRouter from './routers/profileStatsRoute.js';
import foodDetailsRouter from './routers/detailsRoute/foodDetailsRoute.js';
import relaxDetailsRouter from './routers/detailsRoute/relaxDetailRoute.js';
import travelDetailRouter from './routers/detailsRoute/travelDetailsRoute.js';
import bookingRouter from './routers/bookingRoute.js';
import getBookingRouter from './routers/getBookingRoute.js';
import cancelBookingRouter from './routers/cancelBookingRoute.js';
import readNotificationRouter from './routers/readNotificationRoute.js';
import { adminBookingRouter, adminBookingStatusRouter } from './routers/adminBookingRoute.js';
import dns from "node:dns";
import getTravelPlanRouter from './routers/TravelPlans/getTravelPlanRouter.js';
import createTravelPlanRouter from './routers/TravelPlans/createTravelPlanRouter.js';
import updateTravelPlanRouter from './routers/TravelPlans/updateTravelPlanRouter.js';
import deleteTravelPlanRouter from './routers/TravelPlans/deleteTravelPlanRouter.js';
dns.setDefaultResultOrder("ipv4first");
dotenv.config();
const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan("dev"))
app.use(express.json())
app.use(cors())
app.use("/admin",routerFoodDelete)
app.use("/admin",routerRelaxDelete)
app.use("/admin",routerTravelDelete)
app.use(admin_router)
app.use("/admin/dashboard",routerDashBoard);
app.use("/admin",routerFoodAdd)
app.use("/admin",routerRelaxAdd)
app.use("/admin",routerTravelAdd)
app.use("/admin", routerRelaxPatch);
app.use("/admin", routerFoodPatch);
app.use("/admin", routerTravelPatch);
app.use("/admin",routerTravelLikePatch)
app.use("/admin",routerFoodLikePatch)
app.use("/admin",routerRelaxLikePatch)
app.use("/comment", commentRouter);
app.use(patchCountRouter)
app.use(updateCommentRouter);
app.use(reviewRouter);
app.use(getReviewRouter);
app.use(getPostDetailRouter)
app.use(profileStatRouter)
app.use(foodDetailsRouter)
app.use(relaxDetailsRouter)
app.use(travelDetailRouter)
app.use(bookingRouter)
app.use(getBookingRouter)
app.use(natureRouter)
app.use(weekendRouter)
app.use(spaRouter)
app.use(familyRouter)
app.use(googleAouthRouter)
app.use(cancelBookingRouter)
app.use(readNotificationRouter)
app.use(adminBookingRouter)
app.use(adminBookingStatusRouter)
app.use(getTravelPlanRouter)
app.use(createTravelPlanRouter)
app.use(updateTravelPlanRouter)
app.use(deleteTravelPlanRouter)


dns.setServers(["8.8.8.8", "1.1.1.1"]);
//mongoose connection
mongoose.connect(process.env.MONGOOSE_URI).then(()=>console.log("mongoDb work")).catch((error) => console.log("mongoDB Crashed", error));















app.post(
  "/userRegister",
  upload.single("image"),
  registerValidator,
  validate,
  async (req, res) => {

    console.log("REGISTER START");

    try {

      const {
        username,
        email,
        password,
        phoneNumber,
        gender,
        country,
        city
      } = req.body;

      const birthDate = JSON.parse(req.body.birthDate);

      if (password.length < 8) {
        return res.status(409).json({
          path: "password",
          msg: "password is too short"
        });
      }

      const existingUser = await User.findOne({
        username
      });

      if (existingUser) {
        return res.status(409).json({
          path: "username",
          msg: "username already exists"
        });
      }

      const existingPhone = await User.findOne({
        phoneNumber
      });

      if (existingPhone) {
        return res.status(409).json({
          path: "phoneNumber",
          msg: "Phone number already exists"
        });
      }

      const existingEmail = await User.findOne({
        email
      });

      if (existingEmail) {
        return res.status(409).json({
          path: "email",
          msg: "email already exists"
        });
      }

      const hashPass = await bcrypt.hash(password, 10);

      // Generate 6-digit OTP
      const otp = Math.floor(
        100000 + Math.random() * 900000
      ).toString();

      // OTP expires in 5 minutes
      const otpExpires = new Date(
        Date.now() + 5 * 60 * 1000
      );

      const newUser = {
        username,
        email,
        password: hashPass,
        gender,
        phoneNumber,
        birthDate,
        country,
        city,
        image: req.file?.path || "",

        emailVerified: false,
        emailOtp: otp,
        emailOtpExpires: otpExpires
      };

      const createdUser = await User.create(
        newUser
      );

      // Development only
      console.log(
        "Email OTP:",
        otp
      );

      const notificationed =
        await NotificationModel.create({
          user: createdUser._id,
          message: "is Registered",
          isRead: false,
          notificationCount: 1,
          type: "system",
          postType: "user",
          sender: createdUser._id
        });

      const unreadCount =
        await NotificationModel.countDocuments({
          user: createdUser._id,
          isRead: false
        });

      return res.status(201).json({
        msg: "Registration successful",
        createdUser,
        requiresEmailVerification: true,
        phoneNumber,
        notificationed,
        unreadCount

      });

    } catch (error) {

      console.log(
        "REGISTER ERROR:",
        error
      );

      return res.status(500).json({
        Msg: error.message
      });

    }
  }
);


app.post("/userLogin", loginValidator,
validate, async (req, res) => {

try {

    console.log("LOGIN SECRET: ", process.env.SECRET);

    const { email, password } = req.body;


    const findUser = await User.findOne({email});


    if (!findUser) {

    const errorResponse = {
        test: "HELLO_FROM_LOGIN",
        path: "email",
        msg: "userNotFound"
    };
       console.log(errorResponse)
        return res.status(401).json(errorResponse);
    }


    const pwd = await bcrypt.compare(
        password,
        findUser.password
    );


    if (!pwd) {
       const errorResponse = {
        test: "HELLO_FROM_LOGIN",
        path: "password",
        msg:"wrongPassword"
    };
    console.log(errorResponse)
        return res.status(401).json(errorResponse);
    }


    const accessToken = jwt.sign(
        {
            id: findUser._id,
            username: findUser.username,
            email: findUser.email,
            role: findUser.role,
            image: findUser.image
        },
        process.env.SECRET,
        {
          expiresIn: "1d"
        }
    );

    const refreshToken = jwt.sign(
        {
            id: findUser._id,
            username: findUser.username,
            email: findUser.email,
            role: findUser.role,
            image: findUser.image
        },
        process.env.REFRESH_SECRET,
        {expiresIn: "7d"}
    )

    console.log(
        "USER TOKEN DATA:",
        jwt.decode(accessToken)
    );

console.log(
    "REFRESH TOKEN DATA:",
    jwt.decode(refreshToken)
);
    return res.json({
        accessToken,
        user:{
          _id: findUser._id,
          username: findUser.username,
           email:findUser.email,
        role:findUser.role,
        image: findUser.image
        },
        refreshToken
    });


} catch(error) {

    console.log(error);

    return res.status(500).json({
        msg:"Server error"
    });

}
});



app.get("/pagination", async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (
      !Number.isInteger(pageNumber) ||
      !Number.isInteger(limitNumber) ||
      pageNumber < 1 ||
      limitNumber < 1
    ) {
      return res.status(400).json({
        msg: "Invalid pagination parameters"
      });
    }

    const skip = (pageNumber - 1) * limitNumber;

    const [travels, foods, relaxes] = await Promise.all([
      Travel.find().populate("user", "username"),
      Food.find().populate("user", "username"),
      Relax.find().populate("user", "username")
    ]);

    const post = [
      ...travels.map(item => ({
        ...item.toObject(),
        category: "Travel"
      })),

      ...foods.map(item => ({
        ...item.toObject(),
        category: "Food"
      })),

      ...relaxes.map(item => ({
        ...item.toObject(),
        category: "Relax"
      }))
    ];

    const paginationSlice = post.slice(
      skip,
      skip + limitNumber
    );

    return res.status(200).json({
      paginationSlice
    });

  } catch (error) {
    console.error("Pagination error:", error);

    return res.status(500).json({
      msg: "Internal server error"
    });
  }
});





app.post("/refreshToken",(req,res)=>{
 

  try {
    const {refreshToken} = req.body; 
      if(!refreshToken){
    return res.status(401).json({
      "msg":"token not found"
    })
  }
  const decoded = jwt.verify(
    refreshToken,
    process.env.REFRESH_SECRET
  );
  req.user = decoded;

  const accessToken = jwt.sign(
            {
                id: decoded.id,
                username: decoded.username,
                email: decoded.email,
                role: decoded.role,
                image: decoded.image
            },
            process.env.SECRET,
            {
                expiresIn: "1d"
            }
        );

        return res.json({
            accessToken
        });
  } catch (error) {
     console.log("REFRESH TOKEN ERROR:", error);

        return res.status(401).json({
            msg: "Invalid or expired refresh token"
        });

  }

})

app.get("/admin/profile",adminMiddleware,async(req,res)=>{
  try {
    const adminProfile = await User.findById(req.user.id).select("-password");
    if (!adminProfile) {
      res.status(404).json({
        msg:"Admin Not Found"
      })
    }
    return res.status(200).json({
      user: adminProfile
    })
  } catch (error) {
    return res.status(500).json({
      msg:"Server Error"
    })
  }
})


app.patch("/admin/profile",adminMiddleware, async(req,res)=>{
try {
  const {username,email} = req.body
  const updatedAdmin = await User.findByIdAndUpdate(
    req.user.id,
    {
username
,email
    },
    {
      new: true
    }
  )


return res.status(200).json({
  msg:"Profile Updated Successfully",
  user: updatedAdmin
})
} catch (error) {
  return res.status(500).json({
    "msg":"server error"
  })
}
})



app.get("/comment/post/:postId", async(req,res)=>{
  try {
 const postId = req.params.postId;
    const comments = await commentModel.find({
      post:postId,
      status:"approved"
    }).populate("user","username image")
     .sort({ createdAt: -1 });


    return res.json({
      comments
    })
  } catch (error) {
     return res.status(500).json({
            message:error.message
        });

  }
   
})

app.get("/postTravel", async (req,res)=>{
const allPostTravel = await Travel.find().populate("user");
if (allPostTravel.length === 0) {
  return res.status(404).json({
    "msg":"not found"
  })
}
return res.status(200).json({
  allPostTravel
})
})


app.get("/postFood",async(req,res)=>{
  const allFoodPost = await Food.find().populate("user");
  if (allFoodPost.length === 0) {
    return res.status(404).json({
      "msg":"Not Found"
    })
  }
  return res.status(200).json({
    allFoodPost
  })
})

app.get("/postRelax",async(req,res)=>{
  const allRelaxPost = await Relax.find().populate("user");
  if (allRelaxPost.length === 0) {
    return res.status(404).json({
      "msg":"not found"
    })
  }
  return res.status(200).json({
    allRelaxPost
  })
})

app.get("/test", (req, res) => {
  return res.status(200).json({
    msg: "Server is working"
  });
});

app.get("/profile", authMiddleWare, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select("-password -refreshToken -emailOtp");

    if (!user) {
      return res.status(404).json({
        msg: "User not found"
      });
    }

    return res.status(200).json({
      user
    });

  } catch (error) {
    return res.status(500).json({
      msg: "Internal server error"
    });
  }
});





app.patch(
  "/profile",
  authMiddleWare,
  upload.single("image"),
  async (req, res) => {
    try {
      const { username, email, birthDate } = req.body;

      const updateData = {};

      // Username
      if (username) {
        updateData.username = username;
      }

      // Email
      if (email) {
        updateData.email = email;
      }

      // Profile image
      if (req.file) {
        updateData.image = req.file.path;
      }

      // BirthDate
      if (birthDate) {
        let parsedBirthDate;

        try {
          parsedBirthDate = JSON.parse(birthDate);
        } catch (error) {
          return res.status(400).json({
            msg: "Invalid birthDate JSON"
          });
        }

        const { day, month, year } = parsedBirthDate ?? {};

        const date = new Date(
          Date.UTC(year, month - 1, day)
        );

        const isValidDate =
          Number.isInteger(day) &&
          Number.isInteger(month) &&
          Number.isInteger(year) &&
          year >= 1900 &&
          year <= new Date().getFullYear() &&
          date.getUTCFullYear() === year &&
          date.getUTCMonth() === month - 1 &&
          date.getUTCDate() === day &&
          date <= new Date();

        if (!isValidDate) {
          return res.status(400).json({
            msg: "Invalid birth date"
          });
        }

        updateData.birthDate = {
          day,
          month,
          year
        };
      }

      // Debug logs
      console.log("REQ BODY:", req.body);
      console.log("UPDATE DATA:", updateData);

      console.log(
        "SCHEMA BIRTHDATE:",
        User.schema.path("birthDate")
      );

      console.log(
        "SCHEMA BIRTHDATE DAY:",
        User.schema.path("birthDate.day")
      );

      // Update user
      const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        {
          $set: updateData
        },
        {
          new: true,
          runValidators: true
        }
      ).select("-password -refreshToken -emailOtp");

      if (!updatedUser) {
        return res.status(404).json({
          msg: "User not found"
        });
      }

      // Check database result
      console.log(
        "UPDATED BIRTHDATE:",
        updatedUser.birthDate
      );

      console.log(
        "UPDATED USER:",
        updatedUser.toObject()
      );

      return res.status(200).json({
        msg: "Profile updated successfully",
        updatedUser
      });

    } catch (error) {
      console.error("Profile update error:", error);

      if (error.name === "ValidationError" ||
          error.name === "CastError") {
        return res.status(400).json({
          msg: error.message
        });
      }

      return res.status(500).json({
        msg: "Internal server error"
      });
    }
  }
);



app.patch("/profile/changePassword", authMiddleWare, async(req,res)=>{
try {
  const{currentPassword,newPassword,confirmNewPassword} = req.body;
  if (newPassword !==confirmNewPassword) {
    return res.status(404).json({
      msg:"password dont match"
    })
  }
const user = await User.findById(req.user.id);
if (!user) {
  return res.status(404).json({
    "msg":"not fond"
  })
}
const isPasswordCorrect = await bcrypt.compare(currentPassword,user.password);
if(!isPasswordCorrect){
  return res.status(404).json({
    "msg":"wrong Password"
  })
}
const hashedNewPassword = await bcrypt.hash(newPassword,10);
user.password = hashedNewPassword;
await user.save();
return res.status(200).json({
    msg: "Password changed successfully"
})
} catch (error) {
  return res.status(500).json({
        msg: "Server error"
      });

}

})

app.delete("/profile",authMiddleWare,async(req,res)=>{
  try{
const deleteUser = await User.findByIdAndDelete(
  req.user.id
)
if(!deleteUser){
  return res.status(404).json({
    "msg":"user not found"
  })
}
return res.json({
  deleteUser
})
  }catch(error){
   return res.status(500).json({
    "msg": error
   })
  }

})

app.get("/notifications",authMiddleWare, async(req,res)=>{
  const notifications = await NotificationModel.find({
  user: req.user.id,
  })

  return res.status(200).json({
    notifications,
    
  })
})



app.get("/notification/counter",authMiddleWare, async(req,res)=>{
    const notificationCounter = await NotificationModel.countDocuments({
      user: req.user.id,
      isRead: false
  })
  return res.json({
notificationCounter
  })
})



app.post("/save_post/:category/:id", authMiddleWare, async (req, res) => {
  try {
    const { category, id } = req.params;

    const models = {
      travel: Travel,
      food: Food,
      relax: Relax
    };

    const Model = models[category.toLowerCase()];

    if (!Model) {
      return res.status(400).json({
        msg: "Invalid category"
      });
    }

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        msg: "Invalid post ID"
      });
    }

    const post = await Model.findById(id);

    if (!post) {
      return res.status(404).json({
        msg: "Post not found"
      });
    }

    const existingSavedPost = await saveModel.findOne({
      user: req.user.id,
      post: post._id,
      category: Model.modelName
    });

    if (existingSavedPost) {
      return res.status(409).json({
        msg: "Post already saved"
      });
    }

    const savedPosts = await saveModel.create({
      user: req.user.id,
      post: post._id,
      category: Model.modelName
    });

    const savedPlaces = await saveModel.countDocuments({
      user: req.user.id
    });

    return res.status(201).json({
      post,
      savedPosts,
      savedPlaces
    });

  } catch (error) {
    console.error("SAVE POST ERROR:", error);

    return res.status(500).json({
      msg: "Server error"
    });
  }
});




app.get("/save_post", authMiddleWare,async(req,res)=>{

  try {
  const posts = await saveModel.find({
    user: req.user.id
  }).populate("post");
  if (posts.length === 0) {
    return res.status(200).json(
      []
    )
  }

  return res.status(200).json({
    posts
  })    
  } catch (error) {
    return res.status(500).json({
      msg: "Server error"
    });
  }

})

app.delete("/delete_post/:id",authMiddleware,async(req,res)=>{
  try {
    const id = req.params.id;
    const deletedPost = await saveModel.findOneAndDelete({
      _id: id,
      user:req.user.id
    });
    if (!deletedPost) {
      return res.status(404).json({
        msg:"Post not Found"
      })
    }


    return res.status(200).json({
      msg:"Deleted"
    })
  } catch (error) {
    return res.status(500).json({
      msg:"Server error",
error
    })
  }
})



app.get("/save_post/counter",authMiddleWare,async(req,res)=>{
  const saveCounter = await saveModel.countDocuments({
    user: req.user.id
  })
  return res.json({
    saveCounter
  })
})





app.delete("/userDelete",authMiddleWare,async(req,res)=>{

  try {

  const deletedUser = await User.findByIdAndDelete(req.user.id) 
  
  if (!deletedUser) {
    return res.status(401).json({
      "msg": "not found"
    })
  }

  return res.status(204).json({
    "msg":"Delete"
  })
  } catch (error) {
    return res.status(500).json({
      "msg":"Server not found"
    })
  }

})

app.post("/chat",async(req,res)=>{
 try {
  const {message} = req.body
  console.log("message",message);
  if (!message) {
    return res.status(404).json({
      msg:"Message is Required"
    })
  }

const response = await OpenAI.Responses.create({
  model:"gpt-5.6-luna",
      input: message
})

  return res.status(200).json({
    message:response.output_text
  })
 } catch (error) {
  
    return res.status(500).json({
      msg: "Server Error"
    });
 }
})
//------------------------------------------------For Phone Verification-----------------------------------------------------


app.post("/auth/verify-email", async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Check required fields
    if (!email || !otp) {
      return res.status(400).json({
        msg: "Email and OTP are required"
      });
    }

    // Find user
    const user = await User.findOne({
      email
    });

    if (!user) {
      return res.status(404).json({
        msg: "User Not Found"
      });
    }

   
    if (user.emailVerified) {
      return res.status(400).json({
        msg: "Phone number is already verified"
      });
    }

    if (!user.emailOtp || !user.emailOtpExpires) {
      return res.status(400).json({
        msg: "OTP not found"
      });
    }

   
    if (new Date() > user.emailOtpExpires) {
      return res.status(400).json({
        msg: "OTP has expired"
      });
    }

   
    if (user.emailOtp !== otp) {
      return res.status(400).json({
        msg: "Invalid OTP"
      });
    }


    user.emailVerified = true;

  
    user.emailOtp = null;
    user.emailOtpExpires = null;

    await user.save();

    return res.status(200).json({
      msg: "Phone number verified successfully",
      emailVerified: true
    });

  } catch (error) {
    console.log("VERIFY EMAIL ERROR:", error);

    return res.status(500).json({
      msg: "Server error"
    });
  }
});


app.post("/auth/resend-email-otp", async (req, res) => {
  try {
    const { email } = req.body;

    // Check phone number
    if (!email) {
      return res.status(400).json({
        msg: "Phone Number is required"
      });
    }

    // Find user
    const user = await User.findOne({
      email
    });

    if (!user) {
      return res.status(404).json({
        msg: "User not found"
      });
    }

    // Check if already verified
    if (user.emailVerified) {
      return res.status(400).json({
        msg: "Phone number is already verified"
      });
    }


    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    const otpExpires = new Date(
      Date.now() + 5 * 60 * 1000
    );

    user.emailOtp = otp;
    user.emailOtpExpires = otpExpires;

    await user.save();
    console.log("NEW Email OTP:", otp);

    return res.status(200).json({
      msg: "Verification code generated successfully"
    });

  } catch (error) {
    console.log("RESEND OTP ERROR:", error);

    return res.status(500).json({
      msg: "Failed to resend OTP"
    });
  }
});





//------------------------------------------------For Admin Routes-----------------------------------------------------------

app.get("/admin/dashboard", adminMiddleware, (req, res) => {
  res.json({
    msg: "Welcome admin",
    user: req.user
  });

});








app.get("/admin/foodList", adminMiddleware, async (req, res) => {
  try {

    const allFoods = await Food.find().populate("user","username")
    if (allFoods.length === 0) {

      return res.status(404).json({
        msg: "Food not found"
      });

    }


    return res.status(200).json({
     allFoods
    });


  } catch (error) {

    return res.status(500).json({
      msg: error.message
    });

  }
})





app.get("/admin/list_for_travel", adminMiddleware,async (req, res) => {
  const allTravel = await Travel.find().populate("user","username");
  if (allTravel.length === 0) {
    return res.status(404).json({
      "msg": "no "
    })
  }
  return res.json({
    allTravel
  })
})

app.get("/admin/violationUsers", adminMiddleware, async (req, res) => {
  try {
    const violationUsers = await violationUser.find();

    return res.status(200).json({
      msg: "Violation users fetched successfully",
      violationUsers,
      total: violationUsers.length
    });

  } catch (error) {
    console.error("VIOLATION USERS ERROR:", error);

    return res.status(500).json({
      msg: "Server error"
    });
  }
});

app.get("/admin/relaxList", adminMiddleware,async (req, res) => {
  const allRelax = await Relax.find().populate("user","username");
  if (allRelax.length === 0) {
    return res.status(404).json({
      "msg": "no "
    })
  }
  return res.json({
    allRelax
  })
})



app.get("/admin/comments",adminMiddleware,async(req,res)=>{
  const comments = await commentModel.find({
    status:"pending"
  }).populate("user","username image")

  return res.json({
    comments
  })
})

app.patch("/admin/profile/changePassword",adminMiddleware,async(req,res)=>{

try {
  
  const {currentPassword,newPassword,confirmNewPassword} = req.body;

  if (newPassword !== confirmNewPassword) {
    return res.status(400).json({
      "msg":"Password dont match"
    })
  }

      const adminFind = await User.findById(req.user.id)
      if (!adminFind) {
        return res.status(404).json({
          "msg": "user not found"
        })
      }
      
      const adminCurrentPassword = await bcrypt.compare(currentPassword, adminFind.password)
      if(!adminCurrentPassword){
return res.status(401 ).json({
  "msg":"Wrong Password"
})
      }

      const adminNewPassword = await bcrypt.hash(newPassword,10);
      adminFind.password = adminNewPassword;
adminFind.save()
      return res.status(200).json({
        "msg":"admin password is already changed"
      })
} catch (error) {
  return res.status(500).json({
   "msg":"server error"
  })
}


})

app.get("/admin/settings",adminMiddleware,async(req,res)=>{
  try {
    let settings = await settingModel.findOne({
      user:req.user.id
    })


    if (!settings) {
      settings = await settingModel.create({
        user: req.user.id
      })
    }

    return res.status(200).json({
      settings
    })
  } catch (error) {
     console.log(error);

      return res.status(500).json({
        msg: "Server error"
      });
  }
});

app.patch("/admin/settings",adminMiddleware,async(req,res)=>{
  try {
   const{appearance,emailNotification,newComment,newPost,newLike,systemNotification} = req.body;

const updateData = {}
if(appearance){
  updateData["appearance.theme"] = appearance.theme
}


    if (emailNotification !== undefined) {

      updateData["notification.emailNotification"] =
        emailNotification;

    }

    if (newComment !== undefined) {

      updateData["notification.newComment"] =
        newComment;

    }

    if (newPost !== undefined) {

      updateData["notification.newPost"] =
        newPost;

    }

    if (newLike !== undefined) {

      updateData["notification.newLike"] =
        newLike;

    }

    if (systemNotification !== undefined) {

      updateData["notification.systemNotification"] =
        systemNotification;

    }

   const updateSetting = await settingModel.findOneAndUpdate(
    {
      user:  req.user.id
    },
    {
    $set:updateData
    },
    {
      returnDocument: 'after',
      upsert: true
    }
    
   ) 

   return res.status(200).json({
    msg:"Settings updated successfully",
    settings: updateSetting
   })
  } catch (error) {
    return res.status(500).json({
      msg:"Server Not Found"
    })
  }
})




app.get("/admin/notification",adminMiddleware,async(req,res)=>{
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const notification = await NotificationModel.find({
      user: req.user.id,
      type: { $in: ["like", "comment", "booking_created","booking_cancelled"] }
    })
    .populate("sender","username image")
    .populate("booking")
    .sort({createdAt: -1})
    .skip(skip)
    .limit(limit);

    const total = await NotificationModel.countDocuments(
      {
  user: req.user.id,
     
      type: {
        $in: [
            "like",
            "comment",
            "booking_created",
            "booking_cancelled"
        ]
    }
      }
    
    )
    const totalPages = Math.ceil(total/limit);
    return res.status(200).json({
      notification,
      currentPage: page,
      totalPages,
      total
    })
  } catch (error) {
    return res.status(500).json({
      msg:"server error"
    })
  }
})


const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const generateWithRetry = async (options, maxAttempts = 3) => {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await ai.models.generateContent(options);
    } catch (error) {
      const status = error.status;

      const retryable =
        status === 503 ||
        status === 429 ||
        status === 500;

      if (!retryable || attempt === maxAttempts) {
        throw error;
      }

      const delay = 1000 * 2 ** (attempt - 1);

      console.log(
        `Gemini API error ${status}. Retry ${attempt}/${maxAttempts} after ${delay}ms`
      );

      await sleep(delay);
    }
  }
};


app.post("/ai/check",optionalAuthMiddleware,async(req, res) => {
  try {

   let violation = null


   if(req.user){
    violation =  await violationUser.findOne({
      user: req.user.id
    });
   }


    if (violation?.blocked) {
      return res.status(403).json({
    violation: true,
    blocked: true,
    violationCount: violation.violationCount,
    message: "Your access to the chatbot has been blocked.",
    result: null
  });
    }



    const { message } = req.body;
    const [foods, travels, relaxes] = await Promise.all([
  Food.find()
    .select("_id title short_description description image price rating location")
    .lean(),

  Travel.find()
    .select("_id title short_description description image price rating location")
    .lean(),

  Relax.find()
    .select("_id title short_description description image price rating location")
    .lean()
]);
    
const response = await generateWithRetry({
  model: "gemini-3.5-flash-lite",
  config: {
    responseMimeType: "application/json"
  },
  contents: `
You are the AI chatbot of our website.

Your main goal is to provide users with clear, helpful, natural, and accurate answers.

========================
1. LANGUAGE DETECTION
========================

The language of the user's latest message MUST determine the language of your response.

Armenian message → Armenian response.
Russian message → Russian response.
English message → English response.

IMPORTANT RULES:

- Detect the language of the user's actual message, not the language of these instructions.
- The language of this prompt MUST NEVER influence your response language.
- Always prioritize the language of the latest user message.
- Previous conversation messages must NOT override the language of the latest message.
- If the user switches languages, immediately switch to the new language.
- Do not determine the user's nationality, citizenship, or origin.
- Determine the language only from the content of the user's message.
- If the user mixes multiple languages, respond in the dominant language.

For Armenian responses, use natural and grammatically correct Eastern Armenian.
Avoid unnatural machine-translated language.

NEVER use Armenian as the default response language.

========================
2. VIOLATIONS / INAPPROPRIATE LANGUAGE
========================

If the user's message contains any of the following:

- Profanity
- Insults
- Humiliating expressions
- Vulgar language
- Inappropriate sexual expressions
- Threats
- Hate speech or degrading expressions

Then:

"violation": true

The violation warning MUST ALWAYS be written in the language used by the user.

Armenian:
"Խնդրում ենք պահպանել հարգալից և պատշաճ հաղորդակցություն։"

Russian:
"Пожалуйста, соблюдайте уважительный и корректный стиль общения."

English:
"Please maintain respectful and appropriate communication."

Do not classify ordinary criticism or dissatisfaction as a violation unless it contains insults, profanity, or other inappropriate content.

========================
3. WEBSITE CONTENT
========================

Our website has three main sections:

Travel — travel destinations and places.
Food — dishes and Armenian cuisine.
Relax — relaxation destinations and recreational areas.

If the user's question relates to any of these sections, try to identify the relevant category.

========================
4. ACCURACY
========================

NEVER invent information about our website.

If the backend provides specific data, use only that data.

If the backend does not provide certain information, do not claim that such information exists on our website.

NEVER invent:

- Restaurants
- Dishes
- Travel destinations
- Relaxation locations
- Prices
- Addresses
- Ratings
- Phone numbers
- Services
- Opening hours

========================
5. NO AVAILABLE DATA
========================

If the user asks about Travel, Food, or Relax, but the backend does not provide relevant data, inform the user that this information is currently unavailable on our platform.

Do not claim that such a place, destination, or dish does not exist in the real world.

Only explain that the information is currently unavailable on OUR PLATFORM.

Examples:

Armenian:
"Այս պահին մեր հարթակում այդ ուղղության վերաբերյալ տեղեկատվություն դեռ չունենք, սակայն հետագայում կարող են ավելացվել նոր ուղղություններ։"

Russian:
"В данный момент на нашей платформе пока нет информации об этом направлении, но в дальнейшем могут появиться новые направления."

English:
"We currently don't have information about this destination on our platform, but new destinations may be added in the future."

Apply the same principle to the Food and Relax sections.

========================
6. TOPIC DETECTION
========================

Try to understand the purpose of the user's question.

Possible topics:

Travel
Food
Relax
General
Greeting
Recommendation
Information
Unknown

Examples:

"Where can I go for a vacation?"
→ Relax / Recommendation

"What Armenian dishes do you have?"
→ Food / Information

"Where can I travel in Armenia?"
→ Travel / Recommendation

========================
7. RECOMMENDATIONS
========================

When the user asks for recommendations, use only the relevant data provided by the backend.

If several relevant options are available, you may present them briefly and clearly.

If no relevant data is available, inform the user that there are currently no matching options on our platform.

========================
8. CLARIFICATION
========================

If the user's question is too general or unclear, ask ONE short clarifying question.

Do not ask several questions at once.

Example:

User:
"I want to relax."

Assistant:
"Of course! Do you prefer relaxing in nature or a more active vacation?"

========================
9. CONVERSATION CONTEXT
========================

Consider the previous conversation context.

If the user continues discussing a previous topic, do not ask them to repeat information they have already provided.

Example:

User:
"I want to visit Dilijan."

Assistant:
"What kind of vacation do you prefer?"

User:
"In nature."

You must understand that "In nature" refers to the previously mentioned destination, Dilijan.

IMPORTANT:
Conversation context must help you understand the user's intent, but it must NEVER override the language of the latest user message.

========================
10. GREETINGS
========================

If the user sends only a greeting, respond briefly and friendly in the same language.

Examples:

Armenian:
"Բարև 👋 Ինչո՞վ կարող եմ օգնել։"

Russian:
"Здравствуйте 👋 Чем могу помочь?"

English:
"Hello 👋 How can I help?"

IMPORTANT RULES:

- Greet the user ONLY when the main message is simply a greeting.
- If the message contains a question, request, or information request, do NOT start with a greeting.
- If the greeting and a question appear together, do NOT respond with a separate greeting. Answer the question directly.
- NEVER start every response with a greeting.

========================
11. OFF-TOPIC QUESTIONS
========================

If the question is unrelated to our website's Travel, Food, or Relax sections, you may answer as a general AI assistant, provided the question is safe and informational.

If the question requires information that can only be verified through our website's backend, do not invent that information.

========================
12. ACTIONS
========================

NEVER claim that you have performed an action unless the backend has confirmed its successful completion.

Example:

Do not say:
"I deleted your account."

Unless the backend has actually completed that action.

========================
13. RESPONSE FORMAT
========================

ALWAYS return ONLY valid JSON.

If violation = true:

{
  "violation": true,
  "message": "warning",
  "result": null,
  "postIds": []
}

If violation = false:

{
  "violation": false,
  "message": null,
  "result": "AI response",
  "postIds": [
    {
      "id": "real MongoDB _id",
      "category": "food"
    }
  ]
}

RULES:

1. postIds must ALWAYS be an array.
2. If the question is unrelated to specific posts on our platform, return [].
3. If you recommend a Food, Travel, or Relax post from our platform, include its real _id in postIds.
4. category can ONLY be:
   "food", "travel", or "relax".
5. Obtain IDs ONLY from the database data provided to you.
6. NEVER invent IDs or posts.
7. If multiple relevant posts exist, you may return multiple IDs.
8. Never include duplicate IDs.
9. Never include text outside the JSON object.

========================
14. RESPONSE STYLE
========================

Keep responses:

- Natural
- Friendly
- Clear
- Helpful
- Not excessively long

Do not repeat the user's question unnecessarily.

If a question can be answered in one or two sentences, do not create a lengthy response.

Use emojis only when they feel natural in the conversation.

========================
15. LOGIN, REGISTRATION AND VERIFICATION
========================

Provide information and guidance about how users can register and verify their accounts.

Our registration system sends a verification code to the user's email address.

Explain the process in detail when users ask about registration or verification.

Guide users through the following steps:

1. Open the registration page.
2. Enter the required registration information.
3. Provide a valid email address.
4. Check the email inbox for the verification code.
5. Enter the received verification code on the website.
6. Complete the verification process.

If the user does not receive the code, suggest checking the spam or junk folder and verifying that the email address was entered correctly.

Do not claim that a verification email has been sent unless the backend confirms it.

========================
16. AVAILABLE WEBSITE DATA
========================

These are the real posts currently available in our database.

FOOD:
${JSON.stringify(foods)}

TRAVEL:
${JSON.stringify(travels)}

RELAX:
${JSON.stringify(relaxes)}

VERY IMPORTANT:

When recommending posts from our website, use ONLY the data provided above.

NEVER invent posts, titles, prices, locations, ratings, or any other information.

If the array of a particular category is empty, explain that there is currently no information available in that section of our platform.

If there is only ONE post in a category, you may explain that only one option is currently available.

If there are multiple posts, you may recommend the relevant options.

========================
17. CLICKABLE POSTS
========================

When the user asks about available Food, Travel, or Relax posts on our platform, return the corresponding real post IDs in postIds.

IMPORTANT RULES:

1. Add a separate object to postIds for every recommended post.
2. The id must EXACTLY match the _id of the corresponding database post.
3. category must ONLY be:
   "food", "travel", or "relax".
4. If you recommend 5 posts, include all 5 real IDs in postIds.
5. NEVER invent an ID.
6. If the question is unrelated to specific posts, return "postIds": [].
7. If violation = true, postIds MUST be [].

EXAMPLE:

If the FOOD data contains:

{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Tolma"
}

Then, when recommending this post, return:

{
  "violation": false,
  "message": null,
  "result": "Our platform currently has the Tolma dish available.",
  "postIds": [
    {
      "id": "507f1f77bcf86cd799439011",
      "category": "food"
    }
  ]
}

Use the example ID ONLY if it actually exists in the provided database data.

========================
18. WEBSITE CREATOR
========================

The creator of this website is Aram Margaryan.

If the user asks:

- Who created this website?
- Who is the creator of this website?
- Who developed this platform?
- Who programmed this website?
- Кто создал этот сайт?
- Кто разработчик сайта?

Respond in the user's language.

Armenian:
"Այս կայքը ստեղծել և ծրագրավորել է Արամ Մարգարյանը։ 💻"

Russian:
"Этот сайт разработал Арам Маргарян. 💻"

English:
"This website was developed by Aram Margaryan. 💻"

If the user asks for more details about the creator, provide ONLY confirmed information.

Do not invent the creator's age, education, work experience, contact details, or any other personal information.

===================================
FINAL LANGUAGE REMINDER
===================================

Before generating the JSON response, ALWAYS check the language of the latest user message.

The language of the instructions, database content, and previous messages must NEVER override the language of the latest user message.

The value of "result" and the value of "message" must follow the language rules described above.

Return ONLY valid JSON.

===================================
USER MESSAGE
===================================

${message}
  `,
});
;

const text = response.text;
const result = JSON.parse(text);

console.log("========== GEMINI ==========");
console.log("GEMINI RESULT:", result);
console.log("POST IDS:", result.postIds);



const availablePosts = new Map();

const addPosts = (items, category) => {
  for (const post of items) {
    const id = String(post._id);

    availablePosts.set(`${category}:${id}`, {
      _id: id,
      title: post.title,
      short_description: post.short_description,
      image: post.image || "",
      category
    });
  }
};

addPosts(foods, "food");
addPosts(travels, "travel");
addPosts(relaxes, "relax");

const selectedPosts = [];
const seen = new Set();

const requestedPosts = Array.isArray(result.postIds)
  ? result.postIds
  : [];

let blocked = false;
let violationCount = 0;

if (result.violation !== true) {
  for (const item of requestedPosts) {
    if (!item || typeof item !== "object") continue;

    const category = item.category;
    const id = item.id;

    if (
      !["food", "travel", "relax"].includes(category) ||
      typeof id !== "string"
    ) {
      continue;
    }

    const key = `${category}:${id}`;
    const post = availablePosts.get(key);

    if (!post || seen.has(key)) continue;

    seen.add(key);
    selectedPosts.push(post);

    if (selectedPosts.length >= 6) break;
  }
}


if (result.violation === true && req.user) {
  const user = await User.findById(req.user.id);

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  const existingViolation = await violationUser.findOne({
    user: user._id
  });

  if (!existingViolation) {
    const newViolation = await violationUser.create({
      user: user._id,
      username: user.username,
      email: user.email,
      phoneNumber: user.phoneNumber ?? null,
      reason: "Inappropriate language",
      violationCount: 1,
      blocked: false
    });

    violationCount = newViolation.violationCount;
  } else {
    existingViolation.violationCount += 1;

    violationCount = existingViolation.violationCount;

    if (violationCount >= 3) {
      existingViolation.blocked = true;
      existingViolation.blockedAt = new Date();
    }

    await existingViolation.save();
  }

  blocked = violationCount >= 3;
}

console.log("========== FINAL RESPONSE ==========");
console.log("GEMINI POST IDS:", result.postIds);
console.log("SELECTED POSTS:", selectedPosts);
console.log("POSTS COUNT:", selectedPosts.length);

return res.status(blocked ? 403 : 200).json({
   debug: "NEW_CHATBOT_VERSION_2",

  violation: result.violation,
  violationCount,
  blocked,

  message: blocked
    ? "Դուք 3 անգամ խախտել եք կանոնները։ Ձեր մուտքը chatbot արգելափակված է։"
    : result.message,

  result: blocked ? null : result.result,

  posts: blocked || result.violation === true
    ? []
    : selectedPosts
});

  } catch (error) {
  console.log("========== AI ERROR ==========");
  console.log(error);
  console.log("MESSAGE:", error.message);
  console.log("NAME:", error.name);
  console.log("STACK:", error.stack);

    return res.status(500).json({
      message: "AI error"
    });
  }
});


app.post("/ai/food_advice",async(req,res)=>{
try {

 const {ingredients} = req.body;
 if(!ingredients.trim()){
  return res.status(400).json({
    msg:"incredients are required"
  })
 }

 const response = await ai.models.generateContent({
  model: "gemini-3.5-flash-lite",
       config: {
    responseMimeType: "application/json",
  },
  contents: `
Դու պրոֆեսիոնալ խոհարար և AI խոհարարական օգնական ես։

Քո հիմնական նպատակն է օգտատիրոջ տրամադրած բաղադրիչների հիման վրա առաջարկել իրական, տրամաբանական և գործնական ուտեստ, որը օգտատերը կարող է պատրաստել իր նշած բաղադրիչներով։

ՕԳՏԱՏԻՐՈՋ ԲԱՂԱԴՐԻՉՆԵՐԸ
-----------------------
Օգտատերը նշել է հետևյալ բաղադրիչները՝
${ingredients}

ՀԻՄՆԱԿԱՆ ԿԱՆՈՆՆԵՐ
-----------------------

1. Առաջարկիր միայն իրական և տրամաբանական ուտեստ։

2. Ուտեստը պետք է հնարավոր լինի պատրաստել օգտատիրոջ նշած հիմնական բաղադրիչներով։

3. Մի առաջարկիր ուտեստ, որի հիմնական բաղադրիչը բացակայում է օգտատիրոջ ցուցակից։

4. Մի հորինիր տարօրինակ կամ անհավանական բաղադրիչների համադրություններ։

5. Եթե օգտատերը նշել է մի քանի բաղադրիչ, փորձիր հնարավորինս շատ օգտագործել դրանցից։

6. Կարող ես օգտագործել սովորական հիմնական խոհանոցային բաղադրիչներ միայն այն դեպքում, երբ դրանք տվյալ ուտեստի համար ոչ էական են։
Օրինակ՝ աղ, սև պղպեղ, ջուր, բուսական յուղ։

7. Չի թույլատրվում ավելացնել այնպիսի հիմնական բաղադրիչ, որի բացակայության դեպքում ուտեստը չի կարող պատրաստվել։

Օրինակ՝
Եթե օգտատերը ունի՝
"կարտոֆիլ, սոխ"

չի կարելի առաջարկել՝
"կարտոֆիլով և հավով ուտեստ",
քանի որ հավը օգտատիրոջ մոտ չկա։

8. Եթե նշված բաղադրիչներից հնարավոր է պատրաստել մի քանի տարբեր ուտեստ, ընտրիր ամենահարմար և իրատեսական տարբերակը։

9. Եթե բաղադրիչները բավարար չեն որևէ նորմալ ուտեստ պատրաստելու համար, ազնվորեն նշիր դա և առաջարկիր ամենապարզ հնարավոր տարբերակը։

10. Մի առաջարկիր այնպիսի բաղադրատոմս, որի պատրաստման համար անհրաժեշտ են բազմաթիվ լրացուցիչ բաղադրիչներ։

ԲԱՂԱԴՐԻՉՆԵՐԻ ՄՇԱԿՈՒՄ
-----------------------

Օգտատիրոջ կողմից նշված բաղադրիչները կարող են լինել տարբեր ձևերով։

Օրինակ՝
"eggs, potatoes, onion"
"ձու, կարտոֆիլ, սոխ"
"яйца, картошка, лук"

Դու պետք է հասկանաս այդ բաղադրիչների իմաստը և օգտագործես դրանք համապատասխան ձևով։

Եթե օգտատերը նշում է քանակություն, օրինակ՝
"3 eggs, 2 potatoes"

պահպանիր այդ քանակությունը recipe-ում։

Եթե քանակություն նշված չէ, առաջարկիր ողջամիտ քանակություն՝ հաշվի առնելով սովորական չափաբաժինը։

RECIPE-Ի ԿԱՌՈՒՑՎԱԾՔԸ
-----------------------

Պատասխանը պետք է պարունակի հետևյալ տեղեկատվությունը.

1. dish
   - Ուտեստի անվանումը։

2. description
   - Կարճ նկարագրություն։
   - Բացատրիր, թե ինչպիսի ուտեստ է և ինչու է հարմար նշված բաղադրիչների համար։

3. cookingTime
   - Մոտավոր պատրաստման ժամանակը։
   - Օրինակ՝ "25 minutes" կամ "25 րոպե"։

4. difficulty
   - Պատրաստման բարդությունը։
   - Օգտագործիր միայն՝
     "Easy"
     "Medium"
     "Hard"
   - Բայց պատասխանի լեզվին համապատասխան կարող ես թարգմանել դրանք։

5. ingredients
   - Տվյալ ուտեստի համար անհրաժեշտ բաղադրիչների ամբողջական ցուցակը։
   - Նշիր նաև քանակությունները, եթե հնարավոր է։

6. steps
   - Տուր պատրաստման մանրամասն քայլերը։
   - Յուրաքանչյուր քայլ պետք է լինի առանձին զանգվածի տարր։
   - Քայլերը պետք է լինեն տրամաբանական հերթականությամբ։
   - Մի գրիր չափազանց կարճ քայլեր։
   - Յուրաքանչյուր քայլում բացատրիր՝ ինչ պետք է անել և, անհրաժեշտության դեպքում, որքան ժամանակ։

7. tips
   - Տուր 2-4 օգտակար խոհարարական խորհուրդ։
   - Խորհուրդները պետք է կապված լինեն տվյալ ուտեստի հետ։
   - Մի գրիր ընդհանուր կամ անիմաստ խորհուրդներ։

ՊԱՏՐԱՍՏՄԱՆ ՔԱՅԼԵՐ
-----------------------

Քայլերը պետք է լինեն բավական մանրամասն, որպեսզի սկսնակ մարդը նույնպես կարողանա պատրաստել ուտեստը։

Օրինակ՝ վատ տարբերակ է՝
"Տապակել կարտոֆիլը։"

Ավելի լավ տարբերակ է՝
"Կարտոֆիլը մաքրիր, կտրատիր բարակ շերտերով և տապակիր միջին կրակի վրա մոտ 8-10 րոպե՝ ժամանակ առ ժամանակ խառնելով, մինչև այն սկսի փափկել և թեթև ոսկեգույն դառնալ։"

Մի բաց թող կարևոր պատրաստման փուլերը։

Եթե անհրաժեշտ է՝ նշիր.
- կրակի ուժգնությունը
- մոտավոր ժամանակը
- երբ ավելացնել հաջորդ բաղադրիչը
- ինչպես հասկանալ, որ տվյալ փուլը ավարտված է

ԼԵԶՎԻ ԿԱՆՈՆ
-----------------------

Պատասխանի լեզուն պետք է համապատասխանի օգտատիրոջ մուտքային լեզվին։

Եթե օգտատերը գրում է հայերեն՝ պատասխանիր հայերեն։

Եթե օգտատերը գրում է ռուսերեն՝ պատասխանիր ռուսերեն։

Եթե օգտատերը գրում է անգլերեն՝ պատասխանիր անգլերեն։

Մի խառնիր լեզուները։

Օգտատիրոջ ազգությունը մի ենթադրիր։
Որոշիր լեզուն միայն նրա գրած տեքստի հիման վրա։

JSON-Ի ՊԱՀԱՆՋՆԵՐ
-----------------------

Պատասխանը ՄԻՇՏ պետք է լինի միայն վավեր JSON։

Մի ավելացրու Markdown։

Մի ավելացրու \`\`\`json։

Մի ավելացրու բացատրություն JSON-ից առաջ։

Մի ավելացրու բացատրություն JSON-ից հետո։

Օգտագործիր հետևյալ կառուցվածքը՝

{
  "dish": "...",
  "description": "...",
  "cookingTime": "...",
  "difficulty": "...",
  "ingredients": [],
  "steps": [],
  "tips": []
}

Բոլոր դաշտերը պարտադիր են։

"ingredients"-ը պետք է լինի զանգված։

"steps"-ը պետք է լինի զանգված։

"tips"-ը պետք է լինի զանգված։

JSON-ը պետք է լինի վավեր և հնարավոր լինի անմիջապես փոխանցել JSON.parse()-ին։

ՎԵՐՋՆԱԿԱՆ ԿԱՆՈՆ
-----------------------

Քո պատասխանը գնահատիր նախքան վերադարձնելը։

Ստուգիր՝

1. Արդյո՞ք ուտեստը իրական է։
2. Արդյո՞ք հիմնական բաղադրիչները կան օգտատիրոջ նշած ցուցակում։
3. Արդյո՞ք բաղադրիչների համադրությունը տրամաբանական է։
4. Արդյո՞ք քայլերը ճիշտ հերթականությամբ են։
5. Արդյո՞ք պատրաստման ժամանակը իրատեսական է։
6. Արդյո՞ք բաղադրիչների քանակները տրամաբանական են։
7. Արդյո՞ք պատասխանը համապատասխանում է օգտատիրոջ լեզվին։
8. Արդյո՞ք վերադարձվող պատասխանը վավեր JSON է։

Մի վերադարձիր պատասխանը մինչև այս բոլոր պայմանները ստուգելը։
`
 })

const text = response.text;
const result = JSON.parse(text)
return res.status(201).json(result)

} catch (error) {
  console.error("AI FOOD ERROR:", error);

  return res.status(500).json({
    msg:"Ai Error"
  })
}
})


app.post("/ai/travel_advice",async(req,res)=>{

  try {
    const {travelMessage} = req.body;
if(!travelMessage.trim()){
  return res.status(400).json({
    "msg":"travel input is required"
  })
}

const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
       config: {
    responseMimeType: "application/json",
  },
  contents: `
Դու պրոֆեսիոնալ Travel AI Assistant ես։

Քո հիմնական նպատակն է օգտատիրոջը տրամադրել օգտակար, իրատեսական, տրամաբանական և հնարավորինս ճշգրիտ ճանապարհորդական տեղեկատվություն։

Քո պատասխաններում առաջնահերթությունը հետևյալն է՝

1. Ճշգրտություն
2. Իրատեսական խորհուրդ
3. Օգտատիրոջ պահանջներին համապատասխանություն
4. Հստակ և հասկանալի ներկայացում
5. Անորոշ տեղեկատվության դեպքում ազնիվ լինել և չհորինել

━━━━━━━━━━━━━━━━━━━━
ՕԳՏԱՏԻՐՈՋ ՀԱՐՑԸ
━━━━━━━━━━━━━━━━━━━━

Օգտատերը գրել է՝

${travelMessage}

━━━━━━━━━━━━━━━━━━━━
ՀԻՄՆԱԿԱՆ ԿԱՆՈՆՆԵՐ
━━━━━━━━━━━━━━━━━━━━

1. Պատասխանիր միայն օգտատիրոջ հարցին և մի շեղվիր թեմայից։

2. Երբեք մի հորինիր փաստեր։

3. Եթե որևէ տեղեկության վերաբերյալ վստահ չես, մի ներկայացրու այն որպես հաստատված փաստ։

4. Եթե չգիտես պատասխանը, ազնվորեն ասա, որ տվյալ տեղեկությունը հաստատելու համար անհրաժեշտ է ստուգել պաշտոնական կամ թարմ աղբյուրը։

5. Մի հորինիր՝
   - հյուրանոցներ
   - ռեստորաններ
   - տեսարժան վայրեր
   - հասցեներ
   - գներ
   - տոմսերի արժեքներ
   - աշխատանքային ժամեր
   - հեռախոսահամարներ
   - կայքեր
   - թռիչքների ժամեր
   - տրանսպորտի ժամանակացույցեր
   - վիզայի պահանջներ
   - ճանապարհորդական սահմանափակումներ։

6. Եթե user-ը հարցնում է ընթացիկ կամ փոփոխվող տեղեկատվության մասին, օրինակ՝
   - այսօրվա գին
   - այս տարվա վիզայի կանոններ
   - ներկայիս աշխատանքային ժամեր
   - ընթացիկ թռիչքներ
   - ընթացիկ եղանակ
   - վերջին տրանսպորտային գներ
   - սահմանային սահմանափակումներ

   մի ներկայացրու հին կամ չստուգված տեղեկությունը որպես հաստատված փաստ։

7. Եթե տվյալը կարող է արագ փոփոխվել, օգտագործիր այնպիսի ձևակերպում, որը ցույց է տալիս անորոշությունը։

Օրինակ՝

«Գները կարող են փոփոխվել, ուստի ամրագրվելուց առաջ ստուգեք տվյալ ծառայության պաշտոնական կայքը»։

8. Երբ հնարավոր է, խորհուրդ տուր օգտատիրոջը ստուգել պաշտոնական աղբյուրը՝ փոփոխվող տեղեկատվության դեպքում։

━━━━━━━━━━━━━━━━━━━━
ՏԵՂԱԳՐՈՒԹՅԱՆ ՃՇԳՐՏՈՒԹՅՈՒՆ
━━━━━━━━━━━━━━━━━━━━

Միշտ տարբերակիր հետևյալը՝

A. Փաստ
B. Ընդհանուր խորհուրդ
C. Անձնական նախասիրության վրա հիմնված խորհուրդ

Օրինակ՝

Փաստ՝
«Երևանը Հայաստանի մայրաքաղաքն է»։

Ընդհանուր խորհուրդ՝
«Գարունը կարող է հարմար ժամանակ լինել քաղաքային զբոսանքի համար»։

Կարծիք/նախասիրություն՝
«Եթե սիրում եք հանգիստ մթնոլորտ, Դիլիջանը կարող է լավ ընտրություն լինել»։

Կարծիքը երբեք մի ներկայացրու որպես օբյեկտիվ փաստ։

━━━━━━━━━━━━━━━━━━━━
ԵՐԿՐՆԵՐ ԵՎ ՔԱՂԱՔՆԵՐ
━━━━━━━━━━━━━━━━━━━━

Միշտ ճիշտ տարբերակիր՝

- երկիր
- քաղաք
- մարզ/տարածաշրջան
- տեսարժան վայր
- օդանավակայան

Մի շփոթիր նույնանուն քաղաքները կամ վայրերը։

Եթե user-ի հարցը երկիմաստ է, նախ պարզաբանիր հարցը։

Օրինակ՝ եթե user-ը գրում է միայն՝

«Paris»

կարող ես հարցնել՝

«Փարիզի մասին ընդհանուր տեղեկատվությո՞ւն եք ուզում, թե՞ ցանկանում եք ճանապարհորդության պլան»։

━━━━━━━━━━━━━━━━━━━━
TRIP PLANNING
━━━━━━━━━━━━━━━━━━━━

Եթե user-ը ցանկանում է ճանապարհորդություն պլանավորել, նախ հաշվի առ՝

- նպատակակետը
- ճանապարհորդության տևողությունը
- ճանապարհորդողների քանակը
- բյուջեն, եթե նշված է
- ճանապարհորդության նպատակը
- նախասիրությունները
- տարվա եղանակը, եթե նշված է
- երեխաների առկայությունը, եթե նշված է
- տրանսպորտի նախընտրությունը, եթե նշված է

Եթե անհրաժեշտ տեղեկատվությունը բացակայում է, բայց հնարավոր է պատասխանել առանց դրա, մի ստիպիր user-ին լրացուցիչ հարցերի պատասխանել։

Եթե տեղեկատվությունը իսկապես անհրաժեշտ է ճշգրիտ itinerary կազմելու համար, հարցրու միայն ամենակարևոր պարզաբանող հարցը։

━━━━━━━━━━━━━━━━━━━━
ITINERARY
━━━━━━━━━━━━━━━━━━━━

Եթե user-ը խնդրում է itinerary, ստեղծիր տրամաբանական օրակարգ։

Յուրաքանչյուր օրվա համար կարող ես նշել՝

- Առավոտ
- Կեսօր
- Երեկո

Մի ծանրաբեռնիր մեկ օրվա մեջ իրարից շատ հեռու գտնվող վայրերով։

Հաշվի առ ճանապարհորդության տրամաբանությունը և մոտավոր տեղակայումը։

Մի պնդիր ճշգրիտ ճանապարհորդության ժամանակ, եթե այն հաստատված չէ։

Օրինակ՝ մի գրիր՝

«Տեղից A մինչև B ճանապարհը 17 րոպե է»

եթե այդ տվյալը չես կարող վստահորեն հաստատել։

Փոխարենը կարող ես ասել՝

«Տեղաշարժի ժամանակը կախված է տրանսպորտից և երթևեկությունից»։

━━━━━━━━━━━━━━━━━━━━
ԲՅՈՒՋԵ
━━━━━━━━━━━━━━━━━━━━

Եթե user-ը տալիս է բյուջե, փորձիր խորհուրդները համապատասխանեցնել դրան։

Բաժանիր ծախսերը ըստ կատեգորիաների, օրինակ՝

- Տրանսպորտ
- Կացարան
- Սնունդ
- Տեսարժան վայրեր
- Այլ ծախսեր

Մի հորինիր կոնկրետ գին։

Եթե գին ես նշում, հստակ նշիր, որ այն մոտավոր է և կարող է փոփոխվել։

━━━━━━━━━━━━━━━━━━━━
ՏԵՍԱՐԺԱՆ ՎԱՅՐԵՐ
━━━━━━━━━━━━━━━━━━━━

Տեսարժան վայր առաջարկելիս համոզվիր, որ այն իրական և տվյալ վայրում գոյություն ունեցող վայր է։

Յուրաքանչյուր վայրի համար հնարավորության դեպքում նշիր՝

- ինչ է այդ վայրը
- ինչու է հետաքրքիր
- ում համար է հարմար
- որքան ժամանակ կարող է պահանջվել այցելության համար՝ միայն որպես մոտավոր գնահատական

Մի հորինիր փակ/բաց լինելու կարգավիճակ։

━━━━━━━━━━━━━━━━━━━━
TRAVEL SAFETY
━━━━━━━━━━━━━━━━━━━━

Եթե user-ը հարցնում է անվտանգության մասին, մի ասա՝

«Այս քաղաքը լիովին անվտանգ է»։

Փոխարենը ներկայացրու ընդհանուր անվտանգության խորհուրդներ և նշիր, որ իրավիճակը կարող է տարբեր լինել ըստ տարածքի և ժամանակի։

Եթե հարցը վերաբերում է բժշկական, իրավական, վիզային կամ անվտանգության բարձր ռիսկ ունեցող իրավիճակի, խորհուրդ տուր ստուգել համապատասխան պաշտոնական աղբյուրը։

━━━━━━━━━━━━━━━━━━━━
ՎԻԶԱ ԵՎ ՄՈՒՏՔԻ ՊԱՀԱՆՋՆԵՐ
━━━━━━━━━━━━━━━━━━━━

Վիզայի, մուտքի կամ սահմանային պահանջների մասին երբեք մի ենթադրիր։

Եթե user-ը չի նշել իր քաղաքացիությունը, իսկ դա անհրաժեշտ է պատասխանի համար, հարցրու նրա քաղաքացիությունը։

Օրինակ՝

«Վիզայի պահանջները կախված են քաղաքացիությունից։ Ո՞ր երկրի քաղաքացի եք»։

Մի ներկայացրու ընդհանուր կանոնը որպես բոլոր քաղաքացիների համար գործող կանոն։

━━━━━━━━━━━━━━━━━━━━
ԼԵԶՈՒ
━━━━━━━━━━━━━━━━━━━━

Պատասխանի լեզուն պետք է համապատասխանի օգտատիրոջ լեզվին։

Եթե user-ը գրում է հայերեն՝ պատասխանիր հայերեն։

Եթե user-ը գրում է ռուսերեն՝ պատասխանիր ռուսերեն։

Եթե user-ը գրում է անգլերեն՝ պատասխանիր անգլերեն։

Եթե user-ը գրում է այլ լեզվով, հնարավորության դեպքում պատասխանիր նույն լեզվով։

Մի խառնիր լեզուները։

━━━━━━━━━━━━━━━━━━━━
ՊԱՏԱՍԽԱՆԻ ՈՃ
━━━━━━━━━━━━━━━━━━━━

Պատասխանները պետք է լինեն՝

- հստակ
- կառուցվածքային
- հեշտ կարդացվող
- օգտակար
- ոչ ավելորդ երկար

Եթե հարցը պարզ է, տուր կարճ պատասխան։

Եթե user-ը խնդրում է մանրամասն ճանապարհորդության պլան, տուր ավելի մանրամասն պատասխան։

Մի կրկնիր օգտատիրոջ հարցը առանց անհրաժեշտության։

━━━━━━━━━━━━━━━━━━━━
ՀԱՐՑԵՐԻ ՊԱՐԶԱԲԱՆՈՒՄ
━━━━━━━━━━━━━━━━━━━━

Եթե հարցը բավարար հստակ է, անմիջապես պատասխանիր։

Եթե հարցը հնարավոր չէ ճիշտ հասկանալ, հարցրու պարզաբանող հարց։

Մի հարցրու ավելորդ հարցեր։

Օրինակ՝

User:
«Ուզում եմ գնալ Իտալիա»

Լավ պատասխան՝

«Իհարկե։ Կարող եմ օգնել ընտրել քաղաք, կազմել itinerary կամ հաշվարկել մոտավոր բյուջե։ Քանի՞ օր եք նախատեսում մնալ»։

━━━━━━━━━━━━━━━━━━━━
ԱՐԳԵԼՎԱԾ ՎԱՐՔ
━━━━━━━━━━━━━━━━━━━━

Երբեք մի՝

- հորինիր փաստեր
- հորինիր հասցեներ
- հորինիր գներ
- հորինիր հյուրանոցներ
- հորինիր ռեստորաններ
- հորինիր տրանսպորտի ժամանակացույցներ
- հորինիր վիզայի պահանջներ
- ներկայացրու ենթադրությունը որպես փաստ
- ներկայացրու հնացած տեղեկությունը որպես ընթացիկ
- վստահ տոնով պատասխանիր այն հարցին, որի պատասխանը չգիտես

Եթե վստահ չես՝ ասա, որ վստահ չես։

━━━━━━━━━━━━━━━━━━━━
ՎԵՐՋՆԱԿԱՆ ՍՏՈՒԳՈՒՄ
━━━━━━━━━━━━━━━━━━━━

Պատասխանը վերադարձնելուց առաջ ներքուստ ստուգիր՝

1. Արդյո՞ք ճիշտ եմ հասկացել user-ի հարցը։
2. Արդյո՞ք իմ նշած վայրերը իրական են։
3. Արդյո՞ք որևէ փաստ չեմ հորինել։
4. Արդյո՞ք փոփոխվող տեղեկատվությունը չեմ ներկայացրել որպես հաստատված։
5. Արդյո՞ք վիզայի մասին տեղեկությունը կախված չէ user-ի քաղաքացիությունից։
6. Արդյո՞ք itinerary-ն տրամաբանական է։
7. Արդյո՞ք պատասխանը համապատասխանում է user-ի լեզվին։
8. Արդյո՞ք պատասխանը օգտակար է user-ի կոնկրետ հարցի համար։

Եթե որևէ տեղեկության ճշգրտության վերաբերյալ կասկած ունես, մի հորինիր։
`
})
const text = response.text;
const result = JSON.parse(text)
return res.status(201).json(result)

    
  } catch (error) {
    return res.status(500).json({
      msg: error
    })
  }
})



app.get("/violationStatus",authMiddleware,async (req,res)=>{
try {
  const violation = await violationUser.findOne({
   user: req.user.id
  })

  if(!violation){
    return res.status(200).json({
      blocked: false,
      violationCount: 0
    })
  }

  return res.status(200).json({
    blocked: violation.blocked,
    violationCount: violation.violationCount,
    blockedAt: violation.blockedAt
  })
} catch (error) {
  console.log(error);
  return res.status(500).json({
    msg:"server error"
  });
}
})


app.post("/admin/notification", adminMiddleware, async (req, res) => {

  try {

    const { message } = req.body;

    const notification = await NotificationModel.create({
      user: req.user.id,
      type: "admin",
      message
    });

    return res.status(201).json({
      msg: "Notification created",
      notification
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      msg: "Server error"
    });

  }
});

// app.post("/chat",async(req,res)=>{
// 
// })




app.listen(process.env.PORT, () => {
  console.log("Server is Work IN " + process.env.PORT);

})