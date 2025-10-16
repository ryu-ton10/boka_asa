import bgImage from '../../../public/images/background.png';
import kayanoAIntro from '../../../public/images/kayano_a_intro.png';
import mojaIntro from '../../../public/images/moja_intro.png';
import mitoiIntro from '../../../public/images/mitoi_intro.png';
import mokaIntro from '../../../public/images/moka_intro.png';
import ogamiIntro from '../../../public/images/ogami_intro.png';
import shinoIntro from '../../../public/images/shino_intro.png';
import soniaIntro from '../../../public/images/sonia_intro.png';
import tontoIntro from '../../../public/images/tonto_intro.png';
import { Header } from './../components/header';
import { Footer } from './../components/footer';
import './page.css';

const bgStyle = {
  backgroundImage: `url(${bgImage.src})`,
  backgroundPosition: 'center',
  width: '100vw',
  height: 'auto'
};

export default function Home() {
  return (
    <div className="intro" style={bgStyle}>
      <Header />
      <div className='intro__members'>
        <img
          className='intro__image'
          src={kayanoAIntro.src}
          alt="intro"
        />
        <img
          className='intro__image'
          src={mojaIntro.src}
          alt="intro"
        />
        <img
          className='intro__image'
          src={mitoiIntro.src}
          alt="intro"
        />
        <img
          className='intro__image'
          src={mokaIntro.src}
          alt="intro"
        />
        <img
          className='intro__image'
          src={ogamiIntro.src}
          alt="intro"
        />
        <img
          className='intro__image'
          src={shinoIntro.src}
          alt="intro"
        />
        <img
          className='intro__image'
          src={soniaIntro.src}
          alt="intro"
        />
        <img
          className='intro__image'
          src={tontoIntro.src}
          alt="intro"
        />
      </div>
      <Footer />
    </div>
  );
}
