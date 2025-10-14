import Link from 'next/link'
import Image from 'next/image'
import logo from '../../../public/images/logo.png';

import React from 'react';
import './header.css';

export const Header = () => {
	return (
		<div className="header">
			<div className="header__menu">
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
				<div className='header__menu-list'>
					<div className="header__menu-item">
						<Link href={`/summary`}>ボカ朝とは？</Link>
					</div>
					<div className="header__menu-item">
						<Link href={`/intro`}>メンバー</Link>
					</div>
					<div className="header__menu-item">
						<Link href={`/archives`}>アーカイブ</Link>
					</div>
					<div className="header__menu-item">ギャラリー</div>
				</div>
			</div>
		</div>
	);
}