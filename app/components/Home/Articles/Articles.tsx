import React from 'react'
import style from './ArticlesNew.module.css'

const Articles = () => {
  return (
    // <div>Articles</div>
    <div className={style.pensionlayout}>
    <div className={style.pensioners}>
      <div className={style.pen_topdiv}>
        <h1 className={style.pen_bigtext}>Updates and articles from <span className={style.penName}>Penaid </span></h1>
        <div className={style.threeIcons}>
          <div className={style.point}><img src="/assets/images/common/seeAll.svg" alt="see all" /></div>
        </div>


      </div>


      <div className={style.articleLayer}>
          {/* first step */}
          <div className={style.layerBlock}>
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
          </div>

          {/* second step */}
          <div className={style.layerBlock}>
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
          </div>
          {/* last step */}
          <div className={style.layerBlock}>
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
          </div>
      </div>

    </div>


  </div>
  )
}

export default Articles