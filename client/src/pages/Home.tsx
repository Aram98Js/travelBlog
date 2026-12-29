import "./Home.scss"
import travelImg from '/travelImg.jpg'
import relaxImg from '/relaxImg.jpg'
import foodImg from '/FoodImg.jpg'
import type {DataURL, Post, } from "../admin/Interfaces/interface"
import {  Link } from "react-router-dom"
import { Fragment, useEffect, useState } from "react"

import { useTranslation } from "react-i18next";

import PostCard from "../Components/PostCard"
import { Helmet } from "react-helmet-async"
import Button from "../Components/Button"
import { ChevronLeft, ChevronRight } from "lucide-react"

import Loading from "../Components/Loading";


const Home = () => {
  const {t} = useTranslation()

const [page, setPage] = useState(1);
const [loading, setLoading] = useState<boolean>(true);
const [posts, setPosts] = useState<Post[]>([]);
const [error, setError] = useState<string | null>(null);
const limit:number = 6

const UrlData:DataURL[] = [
  {
    id: 1,
    path: "/travel",
    imgUrl: travelImg,
    pathName: t("travel")
  },
  {
    id: 2,
    path: "/food",
    imgUrl: foodImg,
    pathName: t("food")
  },
  {
    id: 3,
    path: "/relax",
    imgUrl: relaxImg,
    pathName: t("relax")
  },
]


const patchLikeCount = async (id: string, path: string) => {
  const token = localStorage.getItem("accessToken");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/admin/${path}/${id}/like`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  const updatedPost = await response.json();

  if (!response.ok) {
    console.error("LIKE ERROR:", updatedPost);
    return;
  }

setPosts(prev =>
  prev.map(post =>
    post._id === id
      ? {
          ...post,
          likesCount: updatedPost.likesCount
        }
      : post
  )
);
};



useEffect(() => {
  const controller = new AbortController();

  const pagination = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/pagination?page=${page}&limit=${limit}`,
        {
          signal: controller.signal
        }
      );

      if (!response.ok) {
        throw new Error("Failed to load posts");
      }

      const data = await response.json();

      if (!controller.signal.aborted) {
        setPosts(data.paginationSlice ?? []);
      }

    } catch (error) {
      if (controller.signal.aborted) return;

      console.error("PAGINATION ERROR:", error);
      setError("Գրառումները բեռնել չհաջողվեց։");
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  pagination();

  return () => {
    controller.abort();
  };
}, [page]);



  return (
<Fragment>  
    <Helmet>
<title>
{t("pagesTitle.homePage")}
</title>


<meta
name="description"
content="
Home page for travel Blog web Site.
"
/>


<meta
property="og:title"
content="Home  Page"
/>
<meta
property="og:description"
content="
Home Page.
"
/>
<meta
property="og:type"
content="website"
/>
    </Helmet>
<section className="home-page">
      <div className="Home_Container">
        <h1>{t("travelHeader")}</h1>
        <p>{t("travelParagraph")}</p>
      </div>

      <div className="secondContainer">
             <div className="serviceHeader">
              <h2>{t("ourServices")}</h2>
             </div>

             <div className="serviceBlock">
               {UrlData.map((item)=>{
                return(
                  <Link key={item.id} className="Services" to={item.path}>
                    <img src={item.imgUrl} alt="" />
                    <span>{item.pathName}</span>
                  </Link>
                )
               })}
             </div>
             
      </div>

<div className="postBlock">
  {posts.length > 0 && (
  <div className="paginationBlock">
    <Button
      className="paginationBtn"
      disabled={page === 1 || loading}
      onClick={() => setPage(prev => prev - 1)}
    >
      <ChevronLeft />
    </Button>

    <Button
      className="paginationBtn"
      disabled={loading || posts.length < limit}
      onClick={() => setPage(prev => prev + 1)}
    >
      <ChevronRight />
    </Button>
  </div>
)}
  

  {loading ? (
    <Loading fullScreen={false} />
  ) : error ? (
    <p role="alert" className="postsError">
      {error}
    </p>
  ) : (
    posts.map((item) => (
      <PostCard
      
        key={item._id}
        post={item}
        likeFunc={patchLikeCount}
      />
    ))
  )}
</div>

      
    </section>
</Fragment>

    
  )
}

export default Home