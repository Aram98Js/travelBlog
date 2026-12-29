import { useTranslation } from "react-i18next";
import "./guideCards.scss";
import Button from "./Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BookingModal from "./BookingModal";

import useCurrency from "../hooks/useCurrency";
import formatPrice from "../utils/formatPrice";
import Map from "./Map/Map";
export  interface GuideCardProps {
     id:string
    image:string;
    title:string;
    category:string
    description:string;
    city:string;
    country:string;
    rating:number;
    views:number;
    price:number
    likes:number;
    isNew?:boolean;
    isPopular?:boolean;

}



const GuideCards = ({
    id,
    image,
    title,
    category,
    description,
    city,
    country,

    rating,
    views,
    likes,
    price,
    isNew,
    isPopular

}:GuideCardProps)=>{
const [isSave, setIsSave] = useState<boolean>(false);
const [isModalOpen,setIsModalOpen] = useState<boolean>(false)
const [selectedCard,setSelectedCard] = useState<GuideCardProps|null>(null)
const {t} = useTranslation();
const navigate = useNavigate();
  const { currency, rates } = useCurrency();
const actionSaveData = async (category:string, id:string)=>{

const token = localStorage.getItem("accessToken")
const response = await fetch(`${import.meta.env.VITE_API_URL}/save_post/${category}/${id}`,{
method:"POST",
headers:{
    Authorization: `Bearer ${token}`
}
});
const data = await response.json();

if (response.ok) {
    handleChangeSave(id)
}
console.log(data);

}

const handleReadGuide = ()=>{
    navigate(`/posts/${category.toLowerCase()}/${id}`)
}

const buttonText = {
    Food: t("orderNow"),
    Relax: t("bookingNow"),
    Travel: t("bookingNow"),
}

const cardData: GuideCardProps = {
    id,
  image,
  title,
  category,
  description,
  city,
  country,
  rating,
  views,
  likes,
  price,
  isNew,
  isPopular  
} 

const handleBooking = (card: GuideCardProps) => {
  setSelectedCard(card);
  setIsModalOpen(true);
};


const handleChangeSave = (id: string)=>{
    setIsSave(true)
const savedPosts = JSON.parse(
  localStorage.getItem("savedPosts") || "[]"
);
if (!savedPosts.includes(id)) {
    savedPosts.push(id)
    localStorage.setItem("savedPosts",JSON.stringify(savedPosts))
}
}

return (
    <>
        <article className={`guide-card ${category.toLowerCase()}-card`}>

            {/* IMAGE SECTION */}
            <div className="guide-card-image">
                <img src={image} alt={title} />

                <div className="image-overlay"></div>

                <div className="badges">
                    {isNew && (
                        <span className="new">
                            {t("travelGuidesTexts.new")}
                        </span>
                    )}

                    {isPopular && (
                        <span className="popular">
                            {t("travelGuidesTexts.popular")}
                        </span>
                    )}
                </div>

                <Button
                    disabled={isSave}
                    onClick={() => actionSaveData(category, id)}
                    className={`saved-btn ${isSave ? "save" : ""}`}
                >
                    {isSave ? "❤" : "🤍"}
                </Button>

                <div className="image-category">
                    {category}
                </div>
            </div>

            {/* CARD CONTENT */}
            <div className="guide-card-content">

                {/* LOCATION AND RATING */}
                <div className="card-meta">
                    <span className="card-location">
                        <span>📍</span>
                        {city}, {country}
                    </span>

                    <span className="card-rating">
                        ⭐ {rating}
                    </span>
                </div>

                {/* TITLE AND DESCRIPTION */}
                <div className="card-main-info">
                    <h3>{title}</h3>

                    <p>{description}</p>
                </div>

                {/* MAP */}
                {category === "Travel" && (
                    <div className="guide-card-map">
                        <div className="map-heading">
                            <span>Explore location</span>
                            <span>⌖</span>
                        </div>

                        <Map />
                    </div>
                )}

                {/* PRICE */}
                <div className="card-price">
                    <span className="price-label">
                        {t("postDetails.Price")}
                    </span>

                    <strong>
                        {formatPrice(price, currency, rates)}
                    </strong>
                </div>

                {/* FOOTER */}
                <div className="card-footer">

                    <div className="stats">
                        <span>
                            <span>👁</span> {views}
                        </span>

                        <span>
                            <span>♥</span> {likes}
                        </span>
                    </div>

                    <div className="buttonsBlock">
                        <Button
                            onClick={() => handleBooking(cardData)}
                            className="OrderBtn"
                        >
                            {buttonText[category as keyof typeof buttonText]}
                        </Button>

                        <Button
                            onClick={handleReadGuide}
                            className="read-btn"
                        >
                            {t("ViewDetails")}
                        </Button>
                    </div>

                </div>
            </div>
        </article>

        {isModalOpen && (
            <BookingModal
                selectedCard={selectedCard}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        )}
    </>
);


}


export default GuideCards;