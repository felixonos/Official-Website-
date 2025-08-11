"use client";
import React, { useEffect, useState } from "react";
import { Card, Col, Pagination, Row, Tab, Tabs } from "react-bootstrap";
import blogService from "@/services/blog/blogServices";
import Link from "next/link";
import SearchResult from "../SearchResult/SearchResult";
import RoundLoader from "../Common/Loader/RoundLoader";
import gbStyle from "../common.module.css";
import style from "./blog.module.css";
import "./blog.css";

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<any>(null);

  const getPost = async () => {
    const res = await blogService.listBlogs({
      page: "1",
      per_page: "10",
      search: searchTerm,
    });
    setSearchResults(res);
  };

  const useDebounce = (value: any, delay: number) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
      const handler = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);

      return () => {
        clearTimeout(handler);
      };
    }, [value, delay]);

    return debouncedValue;
  };

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearchTerm !== null) {
      getPost();
    }
  }, [debouncedSearchTerm]);

  const onSearchChange = (e: any) => {
    setSearchTerm(e.target.value);
  };

  return (
    <section className="container2">
      <Row className={style.pen_topdiv}>
        <Col xs={12} md={8} className={style.pen_bigtext}>
          <h2 className={style.typeColor}>Blog: all the fun stories... </h2>
          <p className="txt">All the stories right at your fingertips!...</p>
        </Col>

        {/* search filter */}
        <Col xs={11} md={6} className="text-md-left mb-md-0">
          <form>
            <span className={style.iconContainer}>
              <img
                src="/assets/images/students/search-normal2.png"
                alt="search"
                loading="lazy"
              />
            </span>

            <div className={`${style.inputContainer}`}>
              <input
                onChange={onSearchChange}
                type="text"
                placeholder="search for articles or videos"
                className={`${style.formInput} form-control mb-2`}
              />
            </div>
          </form>
        </Col>
      </Row>

      {/* Top story page */}
      {searchTerm ? (
        <SearchResult searchResults={searchResults} searchTerm={searchTerm} />
      ) : (
        <TopStories />
      )}
    </section>
  );
};
export default Blog;

const TopStories = () => {
  const [activateTab, setActivateTab] = useState("pensioners");
  const [selectedCategory, setSelectedCategory] = useState(null as any);
  const [topStories, setTopStories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchCategory = async () => {
    const res = await blogService.listCategories("0");

    setSelectedCategory(res[1]);
    if (res.length > 0) {
    }
  };

  const getPost = async (categoryId: string) => {
    const res = await blogService.listBlogs({
      page: "1",
      per_page: "10",
      categories: categoryId,
    });
    setTopStories(res);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchCategory();
  }, []);

  useEffect(() => {
    setIsLoading(true);
    if (selectedCategory) {
      getPost(selectedCategory.id);
    }
  }, [selectedCategory]);

  const removeSquareBrackets = (excerpt: string) => {
    let cleanExcerpt = excerpt.replace(/[^\.\.]*$/gm, " . . ");
    return cleanExcerpt;
  };

  return (
    <>
      <Row>
        <Col>
          <div className={style.topWrapper}>
            <h3 className={style.topStory}>Our Top Story</h3>
            <span className={style.imgWrap}>
              <img
                src="/assets/images/students/dotline.png"
                alt=""
                className={style.imgLine}
              />
            </span>
          </div>
        </Col>
        {isLoading ? (
          <RoundLoader />
        ) : (
          topStories.map((item: any) => (
            <Card
              style={{ border: "none" }}
              className={style.wrapperCont}
              key={item?.id}
            >
              <img
                src={item?.jetpack_featured_media_url}
                alt="article"
                loading="lazy"
                sizes="100vw"
                style={{
                  width: "100%",
                  height: "auto",
                }}
              />

              <div className="d-inline-flex flex-column align-items-start gap-3 justify-content-center">
                <Col xs={12} md={12}>
                  <div className={style.headCont}>
                    <h2 className={style.headtxt}>Penaid Day</h2>
                    <span>
                      <p className={style.date}>
                        {new Date(item?.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </span>
                  </div>
                </Col>

                <Col xs={12} md={10}>
                  <h5 className={style.htxt}>{item?.title?.rendered}</h5>
                </Col>

                <Col xs={12} md={10}>
                  <div
                    className={style.p1}
                    dangerouslySetInnerHTML={{
                      __html: removeSquareBrackets(
                        item?.excerpt?.rendered || ""
                      ),
                    }}
                  ></div>
                </Col>

                <Col xs={12} md={3}>
                  <Link href={`/blog?id=${item?.id}`} className={style.view}>
                    View full story
                    <span>
                      <img
                        src="/assets/images/students/arrow1123.png"
                        alt="icon"
                      />
                    </span>
                  </Link>
                </Col>
              </div>
            </Card>
          ))
        )}
      </Row>

      <Tabs
        activeKey={activateTab}
        onSelect={(k: any) => setActivateTab(k)}
        id="loan-tabs"
        className={style.infoTabContainer}
      >
        <Tab eventKey="pensioners" title="Pensioners" className={style.courses}>
          <Pensioners />
        </Tab>

        <Tab eventKey="learners" title="Learners" className={style.about}>
          <Learners />
        </Tab>

        <Tab eventKey="articles" title="Articles" className={style.about}>
          <Articles />
        </Tab>
      </Tabs>
    </>
  );
};

// pensioners component
const Pensioners = () => {
  const [selectedCategory, setSelectedCategory] = useState(null as any);
  const [pensionersData, setPensionersData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const fetchCategory = async () => {
    const res = await blogService.listCategories("16");

    if (res.length > 0) {
      setSelectedCategory(res[2]);
    }
  };

  const getPost = async (categoryId: string) => {
    const res = await blogService.listBlogs({
      page: "1",
      per_page: "10",
      categories: categoryId,
    });
    setPensionersData(res);
  };

  useEffect(() => {
    fetchCategory();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      getPost(selectedCategory.id);
    }
  }, [selectedCategory]);

  const indexOfLastPost = currentPage * itemsPerPage;
  const indexOfFirstPost = indexOfLastPost - itemsPerPage;
  const currentLearners = pensionersData.slice(
    indexOfFirstPost,
    indexOfLastPost
  );
  const totalPages = Math.ceil(pensionersData.length / itemsPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div>
      <div className={style.articleLayer}>
        {/* first step */}
        {currentLearners.map((item: any) => (
          <div className={style.currentLearners} key={item?.id}>
            {/* xs={12} md={4} */}
            <Card style={{ border: "none" }}>
              <Link href={`/blog?id=${item?.id}`}>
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
                  <h5>{item?.title?.rendered}</h5>

                  <div
                    className={gbStyle.p1}
                    dangerouslySetInnerHTML={{
                      __html: `${item?.excerpt?.rendered.slice(0, 130)}${
                        item?.excerpt?.rendered.length > 120 ? ". . . . ." : ""
                      }`,
                    }}
                  ></div>
                  {/*
                <Row className={style.readCont} style={{ alignSelf: "normal" }}>
                  <Col xs={12} md={4}>
                    <Link
                      href={`/blog?id=${item?.id}`}
                      className={gbStyle.readMore}
                    >
                      Read More
                    </Link>
                  </Col>
                  <Col xs={12} md={4} className={style.readDate}>
                    {new Date(item?.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </Col>
                </Row> */}
                </div>
              </Link>
            </Card>
          </div>
        ))}
      </div>
      <Pagination className={style.pagination}>
        <Pagination.First
          onClick={() => handlePageChange(1)}
          disabled={currentPage === 1}
        >
          <img src="/assets/images/pensioners/arrow-left.png" alt="" /> Previous
        </Pagination.First>
        {[...Array(totalPages)].map((_, index) => (
          <Pagination.Item
            key={index + 1}
            active={index + 1 === currentPage}
            onClick={() => handlePageChange(index + 1)}
          >
            {index + 1}
          </Pagination.Item>
        ))}
        <Pagination.Last
          onClick={() => handlePageChange(1)}
          disabled={currentPage === totalPages}
        >
          Next{" "}
          <img src="/assets/images/pensioners/arrow-right.png" alt="arrow" />
        </Pagination.Last>
      </Pagination>
    </div>
  );
};

// Learners Component
const Learners = () => {
  const [selectedCategory, setSelectedCategory] = useState(null as any);
  const [learnersData, setLearnersData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const fetchCategory = async () => {
    const res = await blogService.listCategories("16");
    console.log(res, "response");

    if (res.length > 0) {
      setSelectedCategory(res[1]);
    }
  };

  const getPost = async (categoryId: string) => {
    const res = await blogService.listBlogs({
      page: "1",
      per_page: "10",
      categories: categoryId,
    });
    console.log(res, "resp");
    setLearnersData(res);
    // .then((res) => {
    // });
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

  const indexOfLastPost = currentPage * itemsPerPage;
  const indexOfFirstPost = indexOfLastPost - itemsPerPage;
  const currentLearners = learnersData.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(learnersData.length / itemsPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div>
      <div className={style.articleLayer}>
        {/* first step */}
        {currentLearners.map((item: any) => (
          <div className={style.currentLearners} key={item.id}>
            <Card style={{ border: "none" }}>
              <Link href={`/blog?id=${item?.id}`}>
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
                  <h5>{item?.title?.rendered}</h5>

                  <div
                    className={gbStyle.p1}
                    dangerouslySetInnerHTML={{
                      __html: `${item?.excerpt?.rendered.slice(0, 130)}${
                        item?.excerpt?.rendered.length > 120 ? ". . . . ." : ""
                      }`,
                    }}
                  ></div>
                  {/*
                <Row className={style.readCont} style={{ alignSelf: "normal" }}>
                  <Col xs={12} md={4}>
                    <Link
                      href={`/blog?id=${item?.id}`}
                      className={gbStyle.readMore}
                    >
                      Read More
                    </Link>
                  </Col>
                  <Col xs={12} md={4} className={style.readDate}>
                    {new Date(item?.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </Col>
                </Row> */}
                </div>
              </Link>
            </Card>
          </div>
        ))}
      </div>
      <Pagination className={style.pagination}>
        <Pagination.First
          onClick={() => handlePageChange(1)}
          disabled={currentPage === 1}
        >
          <img src="/assets/images/pensioners/arrow-left.png" alt="" /> Previous
        </Pagination.First>
        {[...Array(totalPages)].map((_, index) => (
          <Pagination.Item
            key={index + 1}
            active={index + 1 === currentPage}
            onClick={() => handlePageChange(index + 1)}
          >
            {index + 1}
          </Pagination.Item>
        ))}
        <Pagination.Last
          onClick={() => handlePageChange(1)}
          disabled={currentPage === totalPages}
        >
          Next{" "}
          <img src="/assets/images/pensioners/arrow-right.png" alt="arrow" />
        </Pagination.Last>
      </Pagination>
    </div>
  );
};

// Articles Component
const Articles = () => {
  const [selectedCategory, setSelectedCategory] = useState(null as any);
  const [articlesData, setArticlesData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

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

  // Pagination
  const indexOfLastPost = currentPage * itemsPerPage;
  const indexOfFirstPost = indexOfLastPost - itemsPerPage;
  const currentLearners = articlesData.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(articlesData.length / itemsPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div>
      <div className={style.articleLayer}>
        {/* first step */}
        {currentLearners.map((item: any) => (
          <div className={style.currentLearners} key={item?.id}>
            <Card style={{ border: "none" }} className={style.articleLayerSub}>
              <div className="d-inline-flex flex-column align-items-start gap-2">
                <h5>{item?.title?.rendered}</h5>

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
      </div>

      <Pagination className={style.pagination}>
        <Pagination.First
          onClick={() => handlePageChange(1)}
          disabled={currentPage === 1}
        >
          <img src="/assets/images/pensioners/arrow-left.png" alt="" /> Previous
        </Pagination.First>
        {[...Array(totalPages)].map((_, index) => (
          <Pagination.Item
            key={index + 1}
            active={index + 1 === currentPage}
            onClick={() => handlePageChange(index + 1)}
          >
            {index + 1}
          </Pagination.Item>
        ))}
        <Pagination.Last
          onClick={() => handlePageChange(1)}
          disabled={currentPage === totalPages}
        >
          Next{" "}
          <img src="/assets/images/pensioners/arrow-right.png" alt="arrow" />
        </Pagination.Last>
      </Pagination>
    </div>
  );
};
