import Link from 'next/link'

import React from 'react';
import './header.css';

export const Header = () => {
	return (
		<div className="header">
			<div className="header__menu">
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
	);
}