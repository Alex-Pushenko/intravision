import React from 'react';
import './index.scss'
import logo from '../../shared/assets/icons/logo.png'
import book from '../../shared/assets/icons/noun_Book_121819.png'
import city from '../../shared/assets/icons/noun_City_1923172.png'
import file from '../../shared/assets/icons/noun_File_453295.png'
import people from '../../shared/assets/icons/noun_people_1923174.png'
import settings from '../../shared/assets/icons/noun_Settings_1048928.png'
import analytics from '../../shared/assets/icons/analytics.png'
import loop from '../../shared/assets/icons/loop.png'
import {NavLink} from "react-router";

const Header = () => {
    return (
        <section className={'header'}>
            <section className={'header-horizontal'}>
                <div style={{position:'relative'}}>
                <input type="search" className={'header-horizontal__search'}/>
                <span className={'search-icon'}>
                    <img src={loop} alt="иконка лупы" className={'search-icon__img'}/>
                </span>
                </div>
            </section>
            <aside className={'header-vertical'}>
                <div className={'header-vertical__icons'}>
                    <img src={logo} alt="логотип" className={'header-vertical__icons-logo'}/>
                    <NavLink to={'/base'} className={({isActive}) => `header-vertical__subicon ${isActive ? 'header-vertical__subicon-active' : ''}`}>
                        <img src={book} alt="иконка книги" className={'header-vertical__subicon-icon'}/>
                        <p className={'header-vertical__subicon-text'}>База знаний</p>
                    </NavLink>
                    <NavLink to={'/tasks'} className={({isActive}) => `header-vertical__subicon ${isActive ? 'header-vertical__subicon-active' : ''}`}>
                        <img src={file} alt="иконка заявки" className={'header-vertical__subicon-icon'}/>
                        <p className={'header-vertical__subicon-text'}>Заявки</p>
                    </NavLink>
                    <NavLink to={'/team'} className={({isActive}) => `header-vertical__subicon ${isActive ? 'header-vertical__subicon-active' : ''}`}>
                        <img src={people} alt="иконка людей" className={'header-vertical__subicon-icon'}/>
                        <p className={'header-vertical__subicon-text'}>Сотудники</p>
                    </NavLink>
                    <NavLink to={'/clients'} className={({isActive}) => `header-vertical__subicon ${isActive ? 'header-vertical__subicon-active' : ''}`}>
                        <img src={city} alt="иконка здания" className={'header-vertical__subicon-icon'}/>
                        <p className={'header-vertical__subicon-text'}>Клиенты</p>
                    </NavLink>
                    <NavLink to={'/actives'} className={({isActive}) => `header-vertical__subicon ${isActive ? 'header-vertical__subicon-active' : ''}`}>
                        <img src={analytics} alt="иконка моинтора" className={'header-vertical__subicon-icon'}/>
                        <p className={'header-vertical__subicon-text'}>Активы</p>
                    </NavLink>
                    <NavLink to={'/settings'} className={({isActive}) => `header-vertical__subicon ${isActive ? 'header-vertical__subicon-active' : ''}`}>
                        <img src={settings} alt="иконка настроек" className={'header-vertical__subicon-icon'}/>
                        <p className={'header-vertical__subicon-text'}>Настройки</p>
                    </NavLink>
                </div>
            </aside>
        </section>
    );
};

export default Header;