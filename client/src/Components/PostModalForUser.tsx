
import "./postModalForUser.scss"
import type { UserPostData } from '../admin/Interfaces/interface';
import Button from './Button';
import useCurrency from "../hooks/useCurrency";
import formatPrice from "../utils/formatPrice";
import { ArrowRight } from "lucide-react";
 interface PostModalForUserProps {
  post: UserPostData | null;
  isOpen: boolean;
  onClose: () => void;
   onBookNow: (post: UserPostData) => void;
}
const PostModalForUser = ({post,isOpen,onClose,onBookNow}:PostModalForUserProps) => {
  const { currency, rates } = useCurrency();
      if (!isOpen || !post) return null;
  return (
    <div className="user-modal-overlay" onClick={onClose}>

  <div className="user-modal" onClick={(e)=>e.stopPropagation()}>

    <Button className='handleClose' onClick={onClose}>×</Button>
  <h4 className={`${post.category === "Travel"?"travelCategoryBadge":post.category ==="Food"?"FoodCategoryBadge":"RelaxCategoryBadge"}`}>
    {post.category ==="Travel"?"Travel":post.category === "Food"?"Food":"Relax"}
  </h4>

    <img src={post.image}/>

    <div className="modal-body">
      <h2>{post.title}</h2>
      <div className="info">
        ⭐ {post.rating}
        📍 {post.location.city} , {post.location.country}
      </div>

     <div className="statsGridItems">
  <span className="stat-item likes">
    <span className="stat-icon">❤️</span>
    <span className="stat-info">
      <strong>{post.likesCount}</strong>
      <small>Likes</small>
    </span>
  </span>

  <span className="stat-item views">
    <span className="stat-icon">👁</span>
    <span className="stat-info">
      <strong>{post.viewsCount}</strong>
      <small>Views</small>
    </span>
  </span>

  <span className="stat-item comments">
    <span className="stat-icon">💬</span>
    <span className="stat-info">
      <strong>{post.commentCount}</strong>
      <small>Comments</small>
    </span>
  </span>
</div>

      <p>{post.description}</p>
      <p>{formatPrice(post.price,currency,rates)}</p>

      <div className="footer">
        📅 Date {new Date(post.createdAt).toLocaleDateString()}

    <Button className="bookNowBtn" onClick={() => post && onBookNow(post)}>
   <p>Book Now</p>
  <i className="lucide-icon">
    <ArrowRight size={18} />
  </i>
</Button>
      </div>

    </div>

  </div>

</div>
  )
}

export default PostModalForUser