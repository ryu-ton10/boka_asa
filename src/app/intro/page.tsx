'use client';
import Image from 'next/image';
import React, { useState } from 'react';
import bgImage from '../../../public/images/background.png';
import kayanoNormal from '../../../public/images/kayano_normal.png';
import kayanoHovered from '../../../public/images/kayano_hovered.png';
import ogamiNormal from '../../../public/images/ogami_normal.png';
import ogamiHovered from '../../../public/images/ogami_hovered.png';
import mojaNormal from '../../../public/images/moja_normal.png';
import mojaHovered from '../../../public/images/moja_hovered.png';
import tontoNormal from '../../../public/images/tonto_normal.png';
import tontoHovered from '../../../public/images/tonto_hovered.png';
import mochaNormal from '../../../public/images/mocha_normal.png';
import mochaHovered from '../../../public/images/mocha_hovered.png';
import shinoNormal from '../../../public/images/shino_normal.png';
import shinoHovered from '../../../public/images/shino_hovered.png';
import soniaNormal from '../../../public/images/sonia_normal.png';
import soniaHovered from '../../../public/images/sonia_hovered.png';
import mitoiNormal from '../../../public/images/mitoi_normal.png';
import mitoiHovered from '../../../public/images/mitoi_hovered.png';
import xLogo from '../../../public/images/x_logo.png';
import './page.css';

const bgStyle = {
  backgroundImage: `url(${bgImage.src})`,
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
              src={kayanoHovered.src}
              alt="kayanoa"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src={kayanoNormal.src}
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
              src={ogamiHovered.src}
              alt="ogami"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src={ogamiNormal.src}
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
              src={mojaHovered.src}
              alt="moja"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src={mojaNormal.src}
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
              src={tontoHovered.src}
              alt="tonto"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src={tontoNormal.src}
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
              src={mochaHovered.src}
              alt="mocha"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src={mochaNormal.src}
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
              src={shinoHovered.src}
              alt="shino"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src={shinoNormal.src}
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
              src={soniaHovered.src}
              alt="sonia"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src={soniaNormal.src}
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
              src={mitoiHovered.src}
              alt="mitoi"
            />
          ) : (
            <Image
              style={iconNormalStyle}
              priority={false}
              width={150}
              height={150}
              src={mitoiNormal.src}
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
              src={kayanoHovered.src}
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
                  src={xLogo.src}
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
              src={ogamiHovered.src}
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
                  src={xLogo.src}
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
              src={mojaHovered.src}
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
                  src={xLogo.src}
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
              src={tontoHovered.src}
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
                  src={xLogo.src}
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
              src={mochaHovered.src}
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
                  src={xLogo.src}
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
              src={shinoHovered.src}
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
                  src={xLogo.src}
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
              src={soniaHovered.src}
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
                  src={xLogo.src}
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
              src={mitoiHovered.src}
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
                  src={xLogo.src}
                />
              </a>
            </div>
          </div>
        }
      </div>
    </div>
  );
}
