'use client';
import Image from 'next/image';
import React, { useState } from 'react';
import './page.css';

const bgStyle = {
  backgroundImage: `url(https://d292ziq7olgvdp.cloudfront.net/background.png)`,
  backgroundPosition: 'center',
  width: '100vw',
  height: 'auto'
};
const iconNormalStyle = {
  opacity: 0.5,
};
const iconHoveredStyle = {
  opacity: 1,
};

export default function Home() {
  const [isHoveredKayanoA, setIsHoveredKayanoA] = useState(false);
  const onHoverKayanoA = () => setIsHoveredKayanoA(true);
  const onLeaveKayanoA = () => setIsHoveredKayanoA(false);
  const [isHoveredOgami, setIsHoveredOgami] = useState(false);
  const onHoverOgami = () => setIsHoveredOgami(true);
  const onLeaveOgami = () => setIsHoveredOgami(false);
  const [isHoveredMoja, setIsHoveredMoja] = useState(false);
  const onHoverMoja = () => setIsHoveredMoja(true);
  const onLeaveMoja = () => setIsHoveredMoja(false);
  const [isHoveredTonto, setIsHoveredTonto] = useState(false);
  const onHoverTonto = () => setIsHoveredTonto(true);
  const onLeaveTonto = () => setIsHoveredTonto(false);
  const [isHoveredMocha, setIsHoveredMocha] = useState(false);
  const onHoverMocha = () => setIsHoveredMocha(true);
  const onLeaveMocha = () => setIsHoveredMocha(false);
  const [isHoveredShino, setIsHoveredShino] = useState(false);
  const onHoverShino = () => setIsHoveredShino(true);
  const onLeaveShino = () => setIsHoveredShino(false);
  const [isHoveredSonia, setIsHoveredSonia] = useState(false);
  const onHoverSonia = () => setIsHoveredSonia(true);
  const onLeaveSonia = () => setIsHoveredSonia(false);
  const [isHoveredMitoi, setIsHoveredMitoi] = useState(false);
  const onHoverMitoi = () => setIsHoveredMitoi(true);
  const onLeaveMitoi = () => setIsHoveredMitoi(false);
  const [selectedIcon, setSelectedIcon] = useState<string>('kayanoA');

  return (
    <div className="intro" style={bgStyle}>
      <div className='intro__icons'>
        <div
          onMouseEnter={onHoverKayanoA}
          onMouseLeave={onLeaveKayanoA}
          onClick={() => setSelectedIcon('kayanoA')}
        >
          {isHoveredKayanoA ? (
            <Image
              style={iconHoveredStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/kayano_hovered.png"
              alt="kayanoa"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/kayano_normal.png"
              alt="kayanoa"
            />
          )}
        </div>
        <div
          onMouseEnter={onHoverOgami}
          onMouseLeave={onLeaveOgami}
          onClick={() => setSelectedIcon('ogami')}
        >
          {isHoveredOgami ? (
            <Image
              style={iconHoveredStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/ogami_hovered.png"
              alt="ogami"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/ogami_normal.png"
              alt="ogami"
            />
          )}
        </div>
        <div
          onMouseEnter={onHoverMoja}
          onMouseLeave={onLeaveMoja}
          onClick={() => setSelectedIcon('moja')}
        >
          {isHoveredMoja ? (
            <Image
              style={iconHoveredStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/moja_hovered.png"
              alt="moja"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/moja_normal.png"
              alt="moja"
            />
          )}
        </div>
        <div
          onMouseEnter={onHoverTonto}
          onMouseLeave={onLeaveTonto}
          onClick={() => setSelectedIcon('tonto')}
        >
          {isHoveredTonto ? (
            <Image
              style={iconHoveredStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/tonto_hovered.png"
              alt="tonto"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/tonto_normal.png"
              alt="tonto"
            />
          )}
        </div>
        <div
          onMouseEnter={onHoverMocha}
          onMouseLeave={onLeaveMocha}
          onClick={() => setSelectedIcon('mocha')}
        >
          {isHoveredMocha ? (
            <Image
              style={iconHoveredStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/mocha_hovered.png"
              alt="mocha"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/mocha_normal.png"
              alt="mocha"
            />
          )}
        </div>
        <div
          onMouseEnter={onHoverShino}
          onMouseLeave={onLeaveShino}
          onClick={() => setSelectedIcon('shino')}
        >
          {isHoveredShino ? (
            <Image
              style={iconHoveredStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/shino_hovered.png"
              alt="shino"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/shino_normal.png"
              alt="shino"
            />
          )}
        </div>
        <div
          onMouseEnter={onHoverSonia}
          onMouseLeave={onLeaveSonia}
          onClick={() => setSelectedIcon('sonia')}
        >
          {isHoveredSonia ? (
            <Image
              style={iconHoveredStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/sonia_hovered.png"
              alt="sonia"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/sonia_normal.png"
              alt="sonia"
            />
          )}
        </div>
        <div
          onMouseEnter={onHoverMitoi}
          onMouseLeave={onLeaveMitoi}
          onClick={() => setSelectedIcon('mitoi')}
        >
          {isHoveredMitoi ? (
            <Image
              style={iconHoveredStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/mitoi_hovered.png"
              alt="mitoi"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src="https://d292ziq7olgvdp.cloudfront.net/mitoi_normal.png"
              alt="mitoi"
            />
          )}
        </div>
      </div>
      <div className='intro__detail'>
        {selectedIcon === 'kayanoA' &&
          <div className='intro__detail-content'>
            <Image
              priority={false}
              width={1000}
              height={1000}
              src="https://d292ziq7olgvdp.cloudfront.net/kayano_hovered.png"
              alt="kayanoa intro"
            />
            <div className='intro__detail-content-name'>
              <p>KayanoA</p>
              <a
                href="https://x.com/_KayanoA"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  width={40}
                  height={40}
                  alt="x logo"
                  src="https://d292ziq7olgvdp.cloudfront.net/x_logo.png"
                />
              </a>
            </div>
          </div>
        }
        {selectedIcon === 'ogami' &&
          <div className='intro__detail-content'>
            <Image
              priority={false}
              width={1000}
              height={1000}
              src="https://d292ziq7olgvdp.cloudfront.net/ogami_hovered.png"
              alt="ogami intro"
            />
            <div className='intro__detail-content-name'>
              <p>オガミ</p>
              <a
                href="https://x.com/ogamI_virtuaL"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  width={40}
                  height={40}
                  alt="x logo"
                  src="https://d292ziq7olgvdp.cloudfront.net/x_logo.png"
                />
              </a>
            </div>
          </div>
        }
        {selectedIcon === 'moja' &&
          <div className='intro__detail-content'>
            <Image
              priority={false}
              width={1000}
              height={1000}
              src="https://d292ziq7olgvdp.cloudfront.net/moja_hovered.png"
              alt="moja intro"
            />
            <div className='intro__detail-content-name'>
              <p>モジャのすけ</p>
              <a
                href="https://x.com/kuromojyanosuke"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  width={40}
                  height={40}
                  alt="x logo"
                  src="https://d292ziq7olgvdp.cloudfront.net/x_logo.png"
                />
              </a>
            </div>
          </div>
        }
        {selectedIcon === 'tonto' &&
          <div className='intro__detail-content'>
            <Image
              priority={false}
              width={1000}
              height={1000}
              src="https://d292ziq7olgvdp.cloudfront.net/tonto_hovered.png"
              alt="tonto intro"
            />
            <div className='intro__detail-content-name'>
              <p>嘉音 とんと</p>
              <a
                href="https://x.com/27ma4_ton10_v1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  width={40}
                  height={40}
                  alt="x logo"
                  src="https://d292ziq7olgvdp.cloudfront.net/x_logo.png"
                />
              </a>
            </div>
          </div>
        }
        {selectedIcon === 'mocha' &&
          <div className='intro__detail-content'>
            <Image
              priority={false}
              width={1000}
              height={1000}
              src="https://d292ziq7olgvdp.cloudfront.net/mocha_hovered.png"
              alt="mocha intro"
            />
            <div className='intro__detail-content-name'>
              <p>モカ・<wbr />ロップイヤー</p>
              <a
                href="https://x.com/mochalopU0x0U"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  width={40}
                  height={40}
                  alt="x logo"
                  src="https://d292ziq7olgvdp.cloudfront.net/x_logo.png"
                />
              </a>
            </div>
          </div>
        }
        {selectedIcon === 'shino' &&
          <div className='intro__detail-content'>
            <Image
              priority={false}
              width={1000}
              height={1000}
              src="https://d292ziq7olgvdp.cloudfront.net/shino_hovered.png"
              alt="shino intro"
            />
            <div className='intro__detail-content-name'>
              <p>墓穴しの</p>
              <a
                href="https://x.com/GRV__zzz"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  width={40}
                  height={40}
                  alt="x logo"
                  src="https://d292ziq7olgvdp.cloudfront.net/x_logo.png"
                />
              </a>
            </div>
          </div>
        }
        {selectedIcon === 'sonia' &&
          <div className='intro__detail-content'>
            <Image
              priority={false}
              width={1000}
              height={1000}
              src="https://d292ziq7olgvdp.cloudfront.net/sonia_hovered.png"
              alt="sonia intro"
            />
            <div className='intro__detail-content-name'>
              <p>遠坂ソニア</p>
              <a
                href="https://x.com/soniatoosaka"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  width={40}
                  height={40}
                  alt="x logo"
                  src="https://d292ziq7olgvdp.cloudfront.net/x_logo.png"
                />
              </a>
            </div>
          </div>
        }
        {selectedIcon === 'mitoi' &&
          <div className='intro__detail-content'>
            <Image
              priority={false}
              width={1000}
              height={1000}
              src="https://d292ziq7olgvdp.cloudfront.net/mitoi_hovered.png"
              alt="mitoi intro"
            />
            <div className='intro__detail-content-name'>
              <p>黒渕みとい</p>
              <a
                href="https://x.com/3101_9627"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  width={40}
                  height={40}
                  alt="x logo"
                  src="https://d292ziq7olgvdp.cloudfront.net/x_logo.png"
                />
              </a>
            </div>
          </div>
        }
      </div>
    </div>
  );
}
