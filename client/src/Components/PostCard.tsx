import React, { Fragment, useState } from "react";
import Button from "./Button";
import CommentForm from "./CommentForm";
import CommentList from "./CommentList";
import Man from '../assets/pngicons/man (1).png'
import type { Post, UserPostData } from "../admin/Interfaces/interface";
import './PostCard.scss'

import PostModalForUser from "../Components/PostModalForUser"
import formatPrice from "../utils/formatPrice";
import useCurrency from "../hooks/useCurrency";
import type { GuideCardProps } from "./GuideCards";
import BookingModal from "./BookingModal";
import { useTranslation } from "react-i18next";

interface PostCardProps {
  post: Post;
  likeFunc: (id: string, path: string) => void;
    
}

interface TextArea{
  textArea: string;
}

const PostCard = ({post,likeFunc}: PostCardProps) => {
const [openModalData,setOPenModalData] = useState<UserPostData | null>(null);
const [bookingOpen, setBookingOpen] = useState(false);
const [selectedCard, setSelectedCard] = useState<GuideCardProps | null>(null);
const [openModal,setOpenModal] = useState<boolean>(false) 
  const { currency, rates } = useCurrency();
  const {t} = useTranslation()
const [textAreaData,setTextAreaData] = useState<TextArea>({
textArea: ""
})



const sendComment = async (id:string)=>{



const token = localStorage.getItem("accessToken");


const response = await fetch( `${import.meta.env.VITE_API_URL}/comment/post/${id}`,{
method:"POST",
headers:{
"Content-Type":"application/json",
Authorization:`Bearer ${token}`
},

body:JSON.stringify({
text:textAreaData.textArea,
category: post.category
})

});


const data = await response.json();

console.log(data);


setTextAreaData({
textArea:""
});

}

const handleViewCount =  async ( id: string,category:"Food" | "Travel" | "Relax")=>{
  const response = await fetch(`${import.meta.env.VITE_API_URL}/post/view/${category}/${id}`,{
    method:"PATCH"
  });
  const data = await response.json();
  console.log(data);
  
}

const handleCommentChange = (evt:React.ChangeEvent<HTMLTextAreaElement>)=>{
  setTextAreaData({
    ...textAreaData,
    textArea: evt.target.value
  })
}

const handleOpenModal = (post: UserPostData)=>{
  setOPenModalData(post);
setOpenModal(true)
}

const handleCloseModal = ()=>{
  setOPenModalData(null);
  setOpenModal(false)
}

console.log("POST USER:", post.user);
console.log("POST DATA:", post);
const handleBookNow = (post: UserPostData) => {
  setSelectedCard({
    id: post._id,
    image: post.image,
    title: post.title,
    category: post.category,
    description: post.description,
    city: post.location.city,
    country: post.location.country,
    rating: post.rating,
    views: post.viewsCount,
    price: post.price,
    likes: post.likesCount
  });

  setBookingOpen(true);
};
  return (

    <Fragment>
      <div className="post-card">

  <div className="post-image">
    <img src={post.image} alt=""/>

    <span className="category">
      {post.category}
    </span>
  </div>


  <div className="post-content">

    <div className="post-author">

      <img src={Man} alt="Admin" />

      <div className="author-info">
        <h4>{post.user.username}</h4>

        <span>
          {new Date(post.updatedAt)
          .toLocaleDateString()}
        </span>
      </div>

    </div>



    <h2 className="post-title">
      {post.title}
    </h2>



    <p className="post-description">
      {post.description}
    </p>
    <p className="post-description">
      {formatPrice(post.price,currency,rates)}
    </p>



    <div className="post-footer">

      <div className="post-stats">

        <span>
          👁 {post.viewsCount}
        </span>

        <span>
          💬 {post.commentCount}
        </span>

      </div>


      <Button
        className="like-btn"
        onClick={()=>
          likeFunc(post._id,post.category)
        }
      >
        ♡ {post.likesCount}
      </Button>


    </div>



    <CommentList
      postId={post._id}
    />



    <div className="comment-box">

      <CommentForm
        value={textAreaData.textArea}
        onChange={handleCommentChange}
      />


<div className="buttonBlock">
  <Button
        className="sendCommentBtn"
        onClick={() => sendComment(post._id)}
      >
       {t("sendComment")}
      </Button>
      <Button onClick={()=> {
         handleViewCount(post._id,post.category);
         handleOpenModal(post)
      }} className="ViewButton">{t("view")} </Button>
</div>

    

    </div>


  </div>

</div>
<PostModalForUser 
  isOpen={openModal}
  post={openModalData}
  onClose={handleCloseModal}
  onBookNow={handleBookNow}
/>
<BookingModal
  selectedCard={selectedCard}
  isOpen={bookingOpen}
  onClose={() => {
    setBookingOpen(false);
    setSelectedCard(null);
  }}
/>
    </Fragment>
 
  );
};

export default PostCard;