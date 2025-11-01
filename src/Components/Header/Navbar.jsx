import React from 'react';
import gith from '../../assets/assets/gith.png'
import logo from '../../assets/assets/logo.png'

const Navbar = () => {
    return (
        <div>
            <nav className=''>
                <div className="navbar bg-base-100 shadow-sm px-1 md:px-9">
                    <div className="navbar-start ">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            <ul
                                tabIndex="-1"
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                <li><a>Home</a></li>
                                <li>
                                    <a>Apps</a>
                                    
                                </li>
                                <li><a>Installation</a></li>
                            </ul>
                        </div>
                        <a className="btn btn-ghost "><span><img className='h-9' src={logo} alt="" /></span><span className='text-xl bg-gradient-to-l from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>HERO.IO</span></a>
                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1">
                            <li><a>Home</a></li>
                            <li><summary>Apps</summary></li>
                            <li><a>Installation</a></li>
                        </ul>
                    </div>
                    <div className="navbar-end">
                        <a className="btn bg-gradient-to-r from-[#632ee3] to-[#9f62f2] text-white w-[150px] h-[40px]"><img src={gith} alt="" /><span></span>Contribute</a>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;