import Image from 'next/image';
import './page.css';

const bgStyle = {
  backgroundImage: `url(https://d292ziq7olgvdp.cloudfront.net/background.png)`,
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
          src="https://d292ziq7olgvdp.cloudfront.net/logo.png"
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
          src="https://d292ziq7olgvdp.cloudfront.net/summary_atm.png"
          alt="summary atm"
          width={1280}
          height={720}
        />
        <div className='summary__examples'>
          <Image
            src="https://d292ziq7olgvdp.cloudfront.net/example_1.png"
            alt="summary example one"
            width={1280}
            height={720}
          />
          <Image
            src="https://d292ziq7olgvdp.cloudfront.net/example_2.png"
            alt="summary example two"
            width={1280}
            height={720}
          />
          <Image
            src="https://d292ziq7olgvdp.cloudfront.net/example_3.png"
            alt="summary example two"
            width={1280}
            height={720}
          />
        </div>
        <div className='summary__conductor'>
          <Image
            src="https://d292ziq7olgvdp.cloudfront.net/kayano_a_master.png"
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
