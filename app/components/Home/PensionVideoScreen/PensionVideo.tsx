import React from 'react';
import {Col, Container, Row, Button} from 'react-bootstrap';
import style  from './PensionVideoNew.module.css';
import gbStyle  from '../../common.module.css';




// const convertYouTubeUrl = (url:any) => {
//   if (!url || typeof url !== 'string') return null;
//   const videoId = url.split('v=')[1]?.split('&')[0];
//   if (!videoId) return null;
//   return `https://www.instagram.com/reel/CkxgzVrj56F/ `;
// };





const PensionVideo = () => {
  const processedVideoSrc = "https://www.youtube.com/embed/watch?v=E0Nxr9U9SFM&pp=ygUKdHZjIHBlbmFpZA%3D%3D"

  return (
    <>

      <Container >
      <Row  className={style.sectionOne}>
        <Col xs={12} md={7}  className="text-md-left mb-3 mb-md-0 mr-2">
          <div className='d-flex justify-content-between'>

          <p  className={style.homeChip}>
                <span className={`${gbStyle.primaryButtonGradient} ${style.newChip}`}>New!</span> <span className={style.p1}>Get affordable loans
                like never before! 🥳</span>
              </p>
            <img className="d-flex  d-none d-md-flex" src="/assets/images/common/curveArrow.svg"></img>
          </div>




          <h1 className={style.headline}>
            Turn your <em>pension </em> into
            possibilities with customized loan solutions
          </h1>

          <p >
            ​We exist to help pensioners and students turn their retirement and
            educational dreams into reality.{" "}
            <span className={style.easy}>It’s that easy!</span>
          </p>


          <Row className='d-flex gap-3 mt-4'>
            <Col xs={12} md={6}>
          <Button className={`${gbStyle.primaryButtonGradient} ${style.btnTxt} penButton penBtn22 w-100 text-center`}>
          Get a Loan in less than 5 minutes
          </Button>
            </Col>

              <Col xs={12} md={5} className={style.play}>
              <div  className="align-self-center mt-3">
                <img src="/assets/images/common/Gridicons_play.svg" alt="" ></img>
                <span > Play Testimonial Video</span>
              </div>
              </Col>

              <Col xs={12} className={style.float}>
              <img className="d-flex d-md-none" src="/assets/images/common/curveArrow.svg"></img>
              </Col>

          </Row>


        </Col>

        <Col xs={12} md={4} className="text-center">
         <div className={style.videoLayer2}>
          <div className={style.videoLayer}>
            {/* <div >Video here</div> */}
                  <iframe
                    // src={processedVideoSrc}
                    width="100%"
                    loading="lazy"
                    height="315"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
                  />
          </div>
         </div>
        </Col>
      </Row>
      </Container>




    </>
  );
}

export default PensionVideo