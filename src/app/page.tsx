import bgImage from '../../public/images/all.png';
import { Header } from './components/header';
import './page.css';

const bgStyle = {
  backgroundImage: `url(${bgImage.src})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  width: '100vw',
  height: '100vh',
};

export default function Home() {
  return (
    <div className="main" style={bgStyle}>
      <Header />
    </div>
  );
}
