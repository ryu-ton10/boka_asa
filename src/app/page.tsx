import bgImage from '../../public/images/background.png';
import memberOne from '../../public/images/boka_asa_member_1.png';
import memberTwo from '../../public/images/boka_asa_member_2.png';
import logo from '../../public/images/logo.png';
import './page.css';

const bgStyle = {
  backgroundImage: `url(${bgImage.src})`,
  backgroundPosition: 'center',
  height: '100vh',
  width: 'auto',
};

export default function Home() {
  return (
    <div className='main' style={bgStyle}>
        <div className='main__images'>
          <img
            className='member-one'
            src={memberOne.src}
            alt="member one"
          />
          <img
            className='logo'
            src={logo.src}
            alt="member one"
          />
          <img
            className='member-two'
            src={memberTwo.src}
            alt="member two"
          />
        </div>
    </div>
  );
}
