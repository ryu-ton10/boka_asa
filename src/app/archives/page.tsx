import bgImage from '../../../public/images/background.png';
import { Header } from './../components/header';
import { Footer } from './../components/footer';
import './page.css';

const bgStyle = {
  backgroundImage: `url(${bgImage.src})`,
  backgroundPosition: 'center',
  width: '100vw',
  height: 'auto'
};


export default function Archives () {
  return (
    <div style={bgStyle}>
      <Header />
      <div className='archive'>
        <div className='archive__content'>
          <h1>第1回</h1>
          <iframe width="560" height="315" src="https://www.youtube.com/embed/cIjx7frA8DY?si=vFPLwAorZ3Z_6YjX" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
        <div className='archive__content'>
          <h1>第2回</h1>
          <iframe width="560" height="315" src="https://www.youtube.com/embed/nU2_X77168Y?si=YiLNqddgJSW6LK9R" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
        <div className='archive__content'>
          <h1>第3回</h1>
          <iframe width="560" height="315" src="https://www.youtube.com/embed/Qh2U8gwMdBg?si=0LEmt-JrKtTSen8Z" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
      </div>
      <Footer />
    </div>
  );
}