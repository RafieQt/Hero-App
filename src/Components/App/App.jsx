import React from 'react';
import rate from '../../assets/assets/icon-ratings.png'
import downloads from '../../assets/assets/icon-downloads.png'

const App = ({ singleApps }) => {
    return (
        <div>
            <div className='h-108 w-87 bg-white rounded-2xl p-4'>
                <img className='h79 w-99' src={singleApps.image} alt="" />
                <h1 className='text-[#001931] text-xl'>{singleApps.title}</h1>
                <div className='flex justify-between '>
                    <div className='flex gap-1 items-center justify-center bg-[#f1f5e8] px-2 py-1 rounded-xs'>
                        <span><img className='h-4 w-4' src={downloads} alt="" /></span>
                        <p className='text-[#ff8811]'>{singleApps.ratingAvg}</p>
                    </div>
                    <div className='flex gap-1 items-center justify-center bg-[#fff0e1] px-2 py-1 rounded-xs'>
                        <span><img className='h-4 w-4' src={rate} alt="" /></span>
                        <p className='text-[#00d390]'>{singleApps.downloads}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;