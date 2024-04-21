"use client";
import React, { useEffect, useState } from "react";
import style from "./blogPost.module.css";
import { Row } from "react-bootstrap";
import blogService from "@/services/blog/blogServices";
import { useSearchParams } from "next/navigation";
// import { useParams } from "react-router-dom";
export interface IblogResponse {
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  jetpack_featured_media_url: string;
}
const BlogPost = () => {
  const [blogData, setBlogData] = useState<IblogResponse | null>(null);
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  console.log(id, "searchp");

  const getPost = async (id: string) => {
    const res = await blogService.getSinglePost(id);
    const data: IblogResponse = await res;
    console.log(res, "resp");
    setBlogData(data);
    // .then((res) => {
    // });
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

        <p
          className={style.ptxt}
          dangerouslySetInnerHTML={{
            __html: `${blogData?.excerpt?.rendered.slice(0, 130)}${
              (blogData?.excerpt?.rendered.length ?? 0) > 120 ? "" : ""
            }`,
          }}
        ></p>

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

        <p
          className={style.ptxt}
          dangerouslySetInnerHTML={{
            __html: blogData?.excerpt?.rendered || "",
          }}
        ></p>
      </Row>
    </section>
  );
};

export default BlogPost;
