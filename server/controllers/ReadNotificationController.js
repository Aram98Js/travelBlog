import NotificationModel from "../models/Notification.js"



const ReadNotificationController = async (req,res)=>{
try {
    const id = req.params.id
    const isReadNotification = await NotificationModel.findOneAndUpdate(
        {
            _id:id,
            user: req.user.id
        },
        {
            isRead: true
        },
        {
            new: true
        }
    )
    if(!isReadNotification){
        return res.status(404).json({
            msg:"notification not found"

        })
    }

    return res.status(200).json({
        msg: "notification is read",
              notification: isReadNotification
    })

} catch (error) {
  console.error(error);
  return res.status(500).json({
    msg:"Server error"
  })  
}

}

export default ReadNotificationController