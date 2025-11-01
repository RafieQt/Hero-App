import React, { Suspense } from 'react';
import Banner from '../../Components/Banner/Banner';
import TrendingApps from '../../Components/TrendingApps/TrendingApps';
import { useLoaderData } from 'react-router';



const Home = () => {
    const data = useLoaderData();
    return (
        <div>
            <Banner></Banner>
            <TrendingApps data={data}></TrendingApps>
            
        </div>
    );
};

export default Home;