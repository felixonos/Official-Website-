"use client";
import React, { useEffect, useState } from "react";
import { Card, Col, Row } from "react-bootstrap";
import Link from "next/link";
import blogService from "@/services/blog/blogServices";
import gbStyle from "../common.module.css";
import style from "./SearchResult.module.css";
import "./SearchResult.css";

const SearchResult = ({
  searchResults,
  searchTerm,
}: {
  searchResults: any[];
  searchTerm: string;
}) => {
  const [selectedCategory, setSelectedCategory] = useState(null as any);
  const [articlesData, setArticlesData] = useState([]);

  const fetchCategory = async () => {
    const res = await blogService.listCategories("16");
    console.log(res, "response");

    if (res.length > 0) {
      setSelectedCategory(res[0]);
    }
  };

  const getPost = async (categoryId: string) => {
    const res = await blogService.listBlogs({
      page: "1",
      per_page: "10",
      categories: categoryId,
    });
    console.log(res, "resp");
    setArticlesData(res);
  };

  useEffect(() => {
    fetchCategory();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      getPost(selectedCategory.id);
      console.log(selectedCategory.id, "selected");
    }
  }, [selectedCategory]);

  return (
    <section className="container2">
      <div className={style.contentLayer}>
        {articlesData.map((item: any) => (
          <div
            className={`${style.desktopLay} ${style.popularArticles}`}
            key={item?.id}
          >
            {/* xs={12} md={3} */}
            <p>Popular Articles</p>
            <Card style={{ border: "none" }} className={style.articleLayerSub}>
              <div className={style.artLayer}>
                <h5 className={style.htxt}>{item?.title?.rendered}</h5>

                <div
                  className={gbStyle.p1}
                  dangerouslySetInnerHTML={{
                    __html: `${item?.excerpt?.rendered.slice(0, 130)}${
                      item?.excerpt?.rendered.length > 120 ? ". . . . ." : ""
                    }`,
                  }}
                ></div>

                <Row
                  className="d-flex justify-content-between gap-5 "
                  style={{ alignSelf: "normal" }}
                >
                  <Col>
                    <Link
                      href={`/blog?id=${item?.id}`}
                      className={gbStyle.readMore}
                    >
                      Read More
                    </Link>
                  </Col>
                </Row>
              </div>
            </Card>
          </div>
        ))}

        {/* search results list*/}
        <div className={style.searchResultsContainer}>
          {/* xs={12} md={9} */}
          <Row>
            <p className={style.borderLayout}>
              showing search results for: {searchTerm}
            </p>
          </Row>

          <div className={style.searchResults}>
            {searchResults.map((item) => (
              <div className={style.searchResult} key={item?.id}>
                {/* xs={12} md={6} */}
                <Link href={`/blog?id=${item?.id}`}>
                  <Card style={{ border: "none" }}>
                    <img
                      src={item?.jetpack_featured_media_url}
                      alt="article"
                      loading="lazy"
                      sizes="100vw"
                      style={{
                        width: "100%",
                        height: "auto",
                        borderRadius: "35px",
                      }}
                    />
                    <div className="d-inline-flex flex-column align-items-start gap-2">
                      <h5 className={style.htxt}>{item?.title?.rendered}</h5>

                      <div
                        className={gbStyle.p1}
                        dangerouslySetInnerHTML={{
                          __html: `${item?.excerpt?.rendered.slice(0, 130)}${
                            item?.excerpt?.rendered.length > 120
                              ? ". . . . ."
                              : ""
                          }`,
                        }}
                      ></div>
                    </div>
                  </Card>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile view */}
        <div className={style.mobileLayout}>
          {articlesData.map((item: any) => (
            <Col xs={12} md={3} key={item?.id}>
              {/*  */}
              <p>Popular Articles</p>
              <Link href={`/blog?id=${item?.id}`}>
                <Card
                  style={{ border: "none" }}
                  className={style.articleLayerSub}
                >
                  <div className={style.artLayer}>
                    <h5 className={style.htxt}>{item?.title?.rendered}</h5>

                    <div
                      className={gbStyle.p1}
                      dangerouslySetInnerHTML={{
                        __html: `${item?.excerpt?.rendered.slice(0, 130)}${
                          item?.excerpt?.rendered.length > 120
                            ? ". . . . ."
                            : ""
                        }`,
                      }}
                    ></div>

                    <Row
                      className="d-flex justify-content-between gap-5 "
                      style={{ alignSelf: "normal" }}
                    >
                      <Col>
                        <Link
                          href={`/blog?id=${item?.id}`}
                          className={gbStyle.readMore}
                        >
                          Read More
                        </Link>
                      </Col>
                    </Row>
                  </div>
                </Card>
              </Link>
            </Col>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SearchResult;
