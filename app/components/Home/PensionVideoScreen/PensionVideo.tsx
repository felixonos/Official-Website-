import React from 'react';
import {Col, Container, Row,Image , Button} from 'react-bootstrap';
import style  from './PensionVideoNew.module.css';
import gbStyle  from '../../common.module.css';

interface VideoCardProps {
  videoSrc: string;
}


// const convertYouTubeUrl = (url:any) => {
//   if (!url || typeof url !== 'string') return null;
//   const videoId = url.split('v=')[1]?.split('&')[0];
//   if (!videoId) return null;
//   return `https://www.instagram.com/reel/CkxgzVrj56F/ `;
// };


const PensionVideo: React.FC<VideoCardProps> = ({ videoSrc })  => {
  // const processedVideoSrc = convertYouTubeUrl(videoSrc)

  return (
    // <h1 className={style.set}>I love you</h1>
    <>

      <Container>
      <Row  className={style.sectionOne}>
        <Col xs={12} md={7}  className="text-md-left mb-3 mb-md-0 mr-2">
          <div className='d-flex justify-content-between'>

          <p  className={style.homeChip}>
                <span className={`${gbStyle.primaryButtonGradient} ${style.newChip}`}>New!</span> <span className={style.p1}>Get affordable loans
                like never before! 🥳</span>
              </p>
            {/* <Image className={style.floatingImage} src="/assets/images/common/curveArrow.svg"></Image> */}
          </div>




          <h1 >
            Turn your <em >pension </em> into
            possibilities with customized loan solutions
          </h1>

          <p >
            ​We exist to help pensioners and students turn their retirement and
            educational dreams into reality.{" "}
            <span >It’s that easy!</span>
          </p>


          <Row className='d-flex gap-3 mt-4'>
            <Col xs={12} md={6}>
          <Button className={`${gbStyle.primaryButtonGradient} penButton w-100 text-center`}>
          Get a Loan in less than 5 minutes
          </Button>
            </Col>

              <Col xs={12} md={5} className={style.play}>
              <div  className="align-self-center mt-3">
                <Image src="/assets/images/common/Gridicons_play.svg" alt="" ></Image>
                <span > Play Testimonial Video</span>
              </div>
              </Col>

          </Row>


        </Col>

        <Col xs={12} md={4} className="text-center">
         <div className={style.videoLayer2}>
          <div className={style.videoLayer}>
            {/* <div >Video here</div> */}
            {/* {processedVideoSrc && (
                  <iframe
                    src={processedVideoSrc}
                    width="100%"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  ></iframe>
                )} */}
          </div>
{/*  */}
         </div>
        </Col>
      </Row>
{/*https://www.instagram.com/reel/CkxgzVrj56F/  */}
      </Container>




    </>
  );
}

export default PensionVideo