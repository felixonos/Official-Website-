"use client";
import React, { useEffect, useState } from "react";
import { Row } from "react-bootstrap";
import blogService from "@/services/blog/blogServices";
import { useSearchParams } from "next/navigation";
import style from "./blogPost.module.css";
import Link from "next/link";

export interface IblogResponse {
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  jetpack_featured_media_url: string;
}
const BlogPost = () => {
  const [blogData, setBlogData] = useState<IblogResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const getPost = async (id: string) => {
    try {
      const res = await blogService.getSinglePost(id);
      const data: IblogResponse = await res;
      setBlogData(data);
    } catch (ErrorMessage: any) {
      setErrorMessage(ErrorMessage);
    }
  };

  useEffect(() => {
    if (id) {
      getPost(id);
    }
  }, [id]);

  return (
    <section className="container3">
      {errorMessage === 404 ? (
        <div className={style.errorCont}>
          <h3 className={style.errorTxt}>Error</h3>
          <div className={style.imgLayer}>
            <img src="/assets/images/aboutus/404.png" alt="404Image" />
          </div>

          <Link href="/">
            <div className={style.layer}>
              <p className={style.errorButton}>Return to Homepage</p>
            </div>
          </Link>
        </div>
      ) : (
        <Row>
          <h3 className={style.headTxt}>
            {blogData ? blogData?.title?.rendered : "loading..."}
          </h3>

          {blogData?.jetpack_featured_media_url && (
            <img
              src={blogData ? blogData?.jetpack_featured_media_url : " "}
              alt="image"
              loading="lazy"
              style={{
                width: "100%",
                height: "auto",
              }}
              className={style.img}
            />
          )}

          {blogData?.content?.rendered && (
            <p
              className={style.ptxt}
              dangerouslySetInnerHTML={{
                __html: blogData?.content?.rendered || "",
              }}
            ></p>
          )}
        </Row>
      )}
    </section>
  );
};

export default BlogPost;
