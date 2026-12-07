
import { useParams } from 'react-router-dom'
import './details.scss'
import { useEffect, useState } from 'react';
import useCurrency from "../../hooks/useCurrency";
import formatPrice from "../../utils/formatPrice";
import { Helmet } from 'react-helmet-async';

type Travel = {
  _id: string;
  title: string;
  image?: string;
  description?: string;
  short_description?: string;
  price?: number;

}

const TravelDetail = () => {
const {id} = useParams<{id: string}>();
const [loadingId,setLoadingId] = useState<string| null>(null);
const [error,setError] = useState("");
const [post,setPost] = useState<Travel| null>(null);
  const { currency, rates } = useCurrency();


 useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    const getRelax = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/travel/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Գրառումը չի գտնվել");
        }

        const data = await response.json();

        if (controller.signal.aborted) return;

        setPost(data.post ?? data);
        setError("");
      } catch (err) {
        if (controller.signal.aborted) return;

        setError(
          err instanceof Error
            ? err.message
            : "Տեղի է ունեցել սխալ"
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoadingId(id);
        }
      }
    };

    getRelax();

    return () => controller.abort();
  }, [id]);

  if (!id) {
    return <p>Գրառման ID-ն բացակայում է։</p>;
  }

  if (loadingId !== id) {
    return (
      <div className="details-page__loading">
        Տվյալները բեռնվում են...
      </div>
    );
  }
 

  if (error) {
    return (
      <div className="details-page__error">
        {error}
      </div>
    );
  }

  if (!post) {
    return <p>Գրառումը չի գտնվել։</p>;
  }
   console.log("POST:", post);
console.log("POST TITLE:", post?.title);
console.log("ID:", id);
  return (

    <>
    <Helmet>
      
  <title>{post?.title
      ? `${post?.title} | Putevye Zametki`
      : "Putevye Zametki"}</title>
  <meta
    name="description"
    content={post?.short_description || ""}
  />
</Helmet>
    
   <main className="details-page">
      <div className="details-page__container">
        <div className="details-page__hero">
          {post.image && (
            <img src={post.image} alt={post.title} />
          )}
        </div>

        <article className="details-page__content">
          <h1 className="details-page__title">
            {post.title}
          </h1>

          <p className="details-page__short-description">
            {post.short_description}
          </p>

          <section className="details-page__description">
            <h2>Նկարագրություն</h2>
            <p>{post.description}</p>
          </section>

          {post.price != null && (
            <div className="details-page__info">
              <span>{formatPrice(post.price,currency,rates)}</span>
            </div>
          )}
        </article>
      </div>
    </main>
    </>
  )
}

export default TravelDetail