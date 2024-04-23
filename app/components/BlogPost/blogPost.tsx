"use client";
import React, { useEffect, useState } from "react";
import { Row } from "react-bootstrap";
import blogService from "@/services/blog/blogServices";
import { useSearchParams } from "next/navigation";
import style from "./blogPost.module.css";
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
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const getPost = async (id: string) => {
    const res = await blogService.getSinglePost(id);
    const data: IblogResponse = await res;
    setBlogData(data);
  };

  useEffect(() => {
    if (id) {
      getPost(id);
    }
  }, [id]);

  return (
    <section className="container3">
      <Row>
        <h3 className={style.headTxt}>
          {blogData ? blogData?.title?.rendered : "loading..."}
        </h3>

        {blogData?.excerpt?.rendered && (
          <p
            className={style.ptxt}
            dangerouslySetInnerHTML={{
              __html: `${blogData?.excerpt?.rendered}
            `,
            }}
          ></p>
        )}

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
    </section>
  );
};

export default BlogPost;
