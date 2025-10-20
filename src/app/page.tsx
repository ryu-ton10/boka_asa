'use client';
import React from 'react';
import Image from 'next/image';
import './page.css';

const bgStyle = {
  backgroundImage: `url(https://d292ziq7olgvdp.cloudfront.net/background.png)`,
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
          src="https://d292ziq7olgvdp.cloudfront.net/boka_asa_member_1.png"
          priority={false}
          alt="member one"
          width={1920}
          height={1080}
        />
        <Image
          className='main__images-member-two'
          src="https://d292ziq7olgvdp.cloudfront.net/boka_asa_member_2.png"
          priority={false}
          alt="member two"
          width={1298}
          height={468}
        />
      <Image
        className='main__images-logo'
        src="https://d292ziq7olgvdp.cloudfront.net/logo.png"
        priority={false}
        alt="logo"
        width={1920}
        height={1080}
      />
      </div>
    </div>
  );
}
