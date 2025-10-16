import bgImage from '../../../public/images/background.png';
import kayapen from '../../../public/images/kayano_a.png';
import logo from '../../../public/images/logo.png';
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
    <div style={bgStyle}>
      <Header />
      <div className='summary'>
        <img
          className='summary__logo'
          src={logo.src}
          alt="member one"
        />
        <div className='summary__content'>
          <h1>ボカ朝とは？</h1>
          <p>お題に沿ったボカロ曲を１曲考案し、誰の回答が一番相応しいかを決める企画である。</p>
          <h2>企画の流れ</h2>
          <p>
            ①お題が提示される<br />
            ②各自フリップに記入<br />
            ③挙手制で順に公開(自分と同じ回答が出た場合、その時点でフリップ公開)<br />
            ④正解を決める<br />
            ⑤次のお題へ<br />

            ◇お題の例◇<br />
            ・頭文字指定<br />
            →「み」ではじまる可愛い曲と言えば？ など<br />
            ・フリー(本家にはありませんがやりたいので...)<br />
            →辰年にぴったりの曲と言えば？<br />
          </p>
        </div>
        <div className='summary__conductor'>
          <h2>主催</h2>
          <h3>KayanoA</h3>
          <img src={kayapen.src} alt="conductor" />
        </div>
      </div>
      <Footer />
    </div>
  );
}
