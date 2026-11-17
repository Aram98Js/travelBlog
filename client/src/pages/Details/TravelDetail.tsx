
import { useParams } from 'react-router-dom'
import './details.scss'
import { useEffect, useState } from 'react';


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


 useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    const getRelax = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/travel/${id}`,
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
  return (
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
              <span>{post.price} AMD</span>
            </div>
          )}
        </article>
      </div>
    </main>
  )
}

export default TravelDetail