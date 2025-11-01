import React, { useEffect, useState } from 'react';
import Apps from '../../Components/Apps/Apps';

const TrendingApps = ({ data }) => {

    return (
        <div className='bg-[#f5f5f5]'>
            <div className='text-center pb-10  pt-20'>
                <h1 className='text-[#001931] text-5xl font-bold mb-4'>Trending Apps</h1>
                <p className='text-[#627382] text-xl'>Explore All Trending Apps on the Market developed by us</p>
            </div>
            <div className='flex justify-center items-center '>
                <Apps data={data}></Apps>
            </div>
        </div>
    );
};

export default TrendingApps;