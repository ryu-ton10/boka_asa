'use client';
import React, { useState } from 'react';
import bgImage from '../../../public/images/background.png';
import './page.css';

const bgStyle = {
  backgroundImage: `url(${bgImage.src})`,
  backgroundPosition: 'center',
  width: '100vw',
  height: 'auto'
};

export default function Archives () {
  const [activeIndex, setActiveIndex] = useState<number>(1);

  return (
    <div style={bgStyle}>
      <div className='archive'>
        <div className='archive__list'>
          <button
            className='archive__list-button'
            onClick={() => {
              setActiveIndex(1);
            }}
          >
            第1回
          </button>
          <button
            className='archive__list-button'
            onClick={() => {
              setActiveIndex(2);
            }}
          >
            第2回
          </button>
          <button
            className='archive__list-button'
            onClick={() => {
              setActiveIndex(3);
            }}
          >
            第3回
          </button>
          <button
            className='archive__list-button'
            onClick={() => {
              setActiveIndex(4);
            }}
          >
            第4回
          </button>
        </div>
        <div className='archive__content'>
          {activeIndex === 1 && (
            <div className='archive__content-item'>
              <h1>第1回</h1>
              <iframe width="560" height="315" src="https://www.youtube.com/embed/cIjx7frA8DY?si=vFPLwAorZ3Z_6YjX" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
              <h1>お題</h1>
              <p>「か」で始まる中毒性の高い曲と言えば？</p>
              <p>2023年を代表する1曲と言えば？</p>
              <p>TVアニメ「初音ミク」のOP曲になりそうな曲と言えば？</p>
            </div>
          )}
          {activeIndex === 2 && (
            <div className='archive__content-item'>
              <h1>第2回</h1>
              <iframe width="560" height="315" src="https://www.youtube.com/embed/nU2_X77168Y?si=YiLNqddgJSW6LK9R" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
              <h1>お題</h1>
              <p>「ひ」で始まるカッコいい曲と言えば？</p>
              <p>深夜の首都高、カーラジオから流れてきたのは...？</p>
              <p>TVアニメ「鏡音リン・レン」のED曲になりそうな曲と言えば？</p>
            </div>
          )}
          {activeIndex === 3 && (
            <div className='archive__content-item'>
              <h1>第3回</h1>
              <iframe width="560" height="315" src="https://www.youtube.com/embed/Qh2U8gwMdBg?si=0LEmt-JrKtTSen8Z" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
              <h1>お題</h1>
              <p>「あ」で始まる早口の曲と言えば？</p>
              <p>オシャレなバーで流れて欲しい曲と言えば？</p>
              <p>劇場版アニメ「初音ミク」のエンドロールで流れそうな曲と言えば？</p>
            </div>
          )}
          {activeIndex === 4 && (
            <div className='archive__content-item'>
              <h1>第4回</h1>
              <iframe width="560" height="315" src="https://www.youtube.com/embed/P6B5U6uIks0?si=bISYt09Og-o-Pde5" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
              <h1>お題</h1>
              <p>「て」で始まるテンションの上がる曲と言えば？</p>
              <p>テーマパークのパレードで流れそうな曲と言えば？</p>
              <p>テレビアニメ「初音ミク」の特殊EDで流れそうな曲は？</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}