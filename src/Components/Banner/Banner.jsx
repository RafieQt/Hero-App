import React from 'react';
import apple from '../../assets/assets/apple.png'
import google from '../../assets/assets/google.png'
import hero from '../../assets/assets/hero.png'

const Banner = () => {
    return (
        <div>
            <div className='text-center'>
                <h1 className='font-bold text-[#001931] text-7xl mt-20'>We Build <br /><span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Productive</span> Apps</h1>
                <p className='text-[#627382] text-xl mt-4 mb-10'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.<br />Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
            </div>
            <div className='flex justify-center items-center gap-4 mb-10'>
                <button className='btn w-50 h-14 border-[#d2d2d2] bg-transparent font-semibold text-xl'><span><img className='h-8' src={google} alt="" /></span> Google Play</button>
                <button className='btn w-50 h-14 border-[#d2d2d2] bg-transparent font-semibold text-xl'><span><img className='h-8' src={apple} alt="" /></span> Apple Store</button>
            </div>
            <div className='flex justify-center'>
                <img src={hero} alt="" />
            </div>
            <div className='w-full  bg-gradient-to-br from-[#632EE3] via-[#8148EB] to-[#9F62F2]  py-20'>
                <h1 className='text-5xl font-semibold text-white text-center mb-10'>Trusted by Millions, Built for You</h1>
                <div className='flex justify-around items-center'>
                    <div className='text-center'>
                        <p className='text-white text-base'>Total Downloads</p>
                        <h1 className='font-bold text-6xl text-white my-4'>29.6M</h1>
                        <p className='text-white text-base'>21% more than last month</p>
                    </div>
                    <div className='text-center'>
                        <p className='text-white text-base'>Total Reviews</p>
                        <h1 className='font-bold text-6xl text-white my-4'>906K</h1>
                        <p className='text-white text-base'>46% more than last month</p>
                    </div>
                    <div className='text-center'>
                        <p className='text-white text-base'>Total Apps</p>
                        <h1 className='font-bold text-6xl text-white my-4'>132+</h1>
                        <p className='text-white text-base'>31 more will Launch</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Banner;