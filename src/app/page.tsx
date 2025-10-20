'use client';
import React from 'react';
import Image from 'next/image';
import bgImage from '../../public/images/background.png';
import memberOne from '../../public/images/boka_asa_member_1.png';
import memberTwo from '../../public/images/boka_asa_member_2.png';
import logo from '../../public/images/logo.png';
import './page.css';

const bgStyle = {
  backgroundImage: `url(${bgImage.src})`,
  backgroundPosition: 'center',
  height: '90vh',
  width: '100%',
};

export default function Home() {
  return (
    <div className='main' style={bgStyle}>
      <div className='main__images'>
        <Image
          className='main__images-member-one'
          src={memberOne.src}
          priority={false}
          alt="member one"
          width={1920}
          height={1080}
        />
        <Image
          className='main__images-member-two'
          src={memberTwo.src}
          priority={false}
          alt="member two"
          width={1298}
          height={468}
        />
      <Image
        className='main__images-logo'
        src={logo.src}
        priority={false}
        alt="logo"
        width={1920}
        height={1080}
      />
      </div>
    </div>
  );
}
