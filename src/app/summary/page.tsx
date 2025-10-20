import Image from 'next/image';
import bgImage from '../../../public/images/background.png';
import logo from '../../../public/images/logo.png';
import summaryAtm from '../../../public/images/summary_atm.png';
import summaryExampleOne from '../../../public/images/example_1.png';
import summaryExampleTwo from '../../../public/images/example_2.png';
import summaryExampleThree from '../../../public/images/example_3.png';
import kayano from '../../../public/images/kayano_a_master.png';
import './page.css';

const bgStyle = {
  backgroundImage: `url(${bgImage.src})`,
  backgroundPosition: 'center',
  width: '100vw',
  height: 'auto'
};

export default function Home() {
  return (
    <div style={bgStyle}>
      <div className='summary'>
        <Image
          className='summary__logo'
          src={logo.src}
          alt="summary logo"
          width={1298}
          height={468}
        />
        <div className='summary__content'>
          <h1>ボカ朝とは？</h1>
          <p>お題に沿ったボカロ曲を１曲考案し<br />誰の回答が一番相応しいかを決める企画である。</p>
        </div>
        <Image
          className='summary__atm'
          src={summaryAtm.src}
          alt="summary atm"
          width={1280}
          height={720}
        />
        <div className='summary__examples'>
          <Image
            src={summaryExampleOne.src}
            alt="summary example one"
            width={1280}
            height={720}
          />
          <Image
            src={summaryExampleTwo.src}
            alt="summary example two"
            width={1280}
            height={720}
          />
          <Image
            src={summaryExampleThree.src}
            alt="summary example two"
            width={1280}
            height={720}
          />
        </div>
        <div className='summary__conductor'>
          <Image
            src={kayano.src}
            alt="conductor"
            width={1280}
            height={720}
          />
          <div className='summary__conductor--name'>
            <h2>主催</h2>
            <h3>KayanoA</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
