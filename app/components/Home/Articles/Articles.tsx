import React from 'react'
import { Col, Row } from 'react-bootstrap'
import { Container } from 'react-bootstrap'
import style from './ArticlesNew.module.css'

const Articles = () => {
  return (
    // <div>Articles</div>
    <Container>

    <div className={style.pensioners}>
      <Row className={style.pen_topdiv}>
        <Col xs={12} md={7} className={style.pen_bigtext}>Updates and articles from <span className={style.penName}>Penaid </span></Col>
        <Col xs={12} md={5} className={style.threeIcons}>
          <div className={style.point}><img src="/assets/images/common/seeAll.svg" alt="see all" /></div>
        </Col>


      </Row>


      <Row className={style.articleLayer}>
          {/* first step */}
          <Col xs={12} md={4} className={style.layerBlock}>
          <div className={style.article}>
            {/* image */}
            <img src="/assets/images/common/articleImage.svg" alt="" />
          </div>
          <div className={style.articleText}>
              {/* text */}
              <p className={style.txt}>Penaid launched SLA in Q3 2023 to provide affordable loan to Students </p>
              <p className={style.txt2}>Worried you might not get the right loan for your dream school? Penaid is here for you. We aim to provide the </p>
              <div className={style.readmore}>
                <div className={style.read}>
                  {/* read */}
                  Read More
                </div>
                <div className={style.readDate}>
                  {/* date */}
                  May 30, 2023
                </div>
              </div>
          </div>
          </Col>

          {/* second step */}
          <Col  xs={12} md={4}  className={style.layerBlock}>
          <div className={style.article}>
            {/* image */}
            <img src="/assets/images/common/articleImage2.svg" alt="" />
          </div>
          <div className={style.articleText}>
              {/* text */}
              <p className={style.txt}>Penaid launched SLA in Q3 2023 to provide affordable loan to Students </p>
              <p className={style.txt2}>Worried you might not get the right loan for your dream school? Penaid is here for you. We aim to provide the </p>
              <div className={style.readmore}>
                <div className={style.read}>
                  {/* read */}
                  Read More
                </div>
                <div className={style.readDate}>
                  {/* date */}
                  May 31, 2023
                </div>
              </div>
          </div>
          </Col>
          {/* last step */}
          <Col  xs={12} md={4}  className={style.layerBlock}>
          <div className={style.article}>
            {/* image */}
            <img src="/assets/images/common/articleImage3.svg" alt="" />
          </div>
          <div className={style.articleText}>
              {/* text */}
              <p className={style.txt}>Penaid launched SLA in Q3 2023 to provide affordable loan to Students </p>
              <p className={style.txt2}>Worried you might not get the right loan for your dream school? Penaid is here for you. We aim to provide the </p>
              <div className={style.readmore}>
                <div className={style.read}>
                  {/* read */}
                  Read More
                </div>
                <div className={style.readDate}>
                  {/* date */}
                  May 20, 2023
                </div>
              </div>
          </div>
          </Col>
      </Row>

    </div>




    </Container>
  )
}

export default Articles