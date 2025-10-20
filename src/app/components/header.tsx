'use client';
import Link from 'next/link'
import Image from 'next/image'
import logo from '../../../public/images/logo.png';

import React, { useEffect } from 'react';
import './header.css';

export const Header = () => {
	const [isHamburgerStyle, setIsHamburgerStyle] = React.useState(false);

	useEffect(() => {
		if ( innerWidth < 768 ) {
			setIsHamburgerStyle(true);
		} else {
			setIsHamburgerStyle(false);
		}
	}, [])

	return (
		<div className="header">
			<div className="header__menu" id="header__menu">
				<div className="header__menu-top">
					<div className="header__menu-item">
						<Link href={`/`}>
							<Image
								src={logo.src}
								alt="Logo"
								width={120}
								height={40}
							/>
						</Link>
					</div>
				</div>
				{ isHamburgerStyle ? 
					<div>
						<input type="checkbox" id="header__hamburger-toggle" hidden />

						<label className="header__hamburger-menu-icon" htmlFor="header__hamburger-toggle">
							<span></span>
							<span></span>
							<span></span>
						</label>

						<div className='header__hamburger-menu'>
							<div className="header__hamburger-menu-item" onClick={() => {
								const toggle = document.getElementById("header__hamburger-toggle") as HTMLInputElement;
								toggle.checked = false;
							}}>
								<Link href={`/summary`}><p>ボカ朝とは？</p></Link>
							</div>
							<div className="header__hamburger-menu-item" onClick={() => {
								const toggle = document.getElementById("header__hamburger-toggle") as HTMLInputElement;
								toggle.checked = false;
							}}>
								<Link href={`/intro`}><p>メンバー</p></Link>
							</div>
							<div className="header__hamburger-menu-item" onClick={() => {
								const toggle = document.getElementById("header__hamburger-toggle") as HTMLInputElement;
								toggle.checked = false;
							}}>
								<Link href={`/archives`}><p>アーカイブ</p></Link>
							</div>
							<div className="header__hamburger-menu-item"><p>ギャラリー</p></div>
						</div>
					</div>
				: 
					<div className='header__menu-list'>
						<div className="header__menu-item">
							<Link href={`/summary`}><p>ボカ朝とは？</p></Link>
						</div>
						<div className="header__menu-item">
							<Link href={`/intro`}><p>メンバー</p></Link>
						</div>
						<div className="header__menu-item">
							<Link href={`/archives`}><p>アーカイブ</p></Link>
						</div>
						<div className="header__menu-item"><p>ギャラリー</p></div>
					</div>
				 }
			</div>
		</div>
	)
}