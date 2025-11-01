import React from 'react';
import error404 from '../../assets/assets/error-404.png'
const ErrorMessage = () => {
    return (
        <div className='bg-[#f5f5f5] pt-15 pb-20'>
            <img className='mx-auto mt-30 mb-15' src={error404} alt="" />
            <h1 className='text-5xl text-center'>Oops, page not found!</h1>
            <p className='text-center mt-2 mb-4 text-[#627382]'>The page you are looking for is not available.</p>
            <div className='flex justify-center'>
                <button className='btn bg-gradient-to-r from-[#632ee3] to-[#9f62f2] text-white w-[150px] h-[48px]'>Go Back!</button>
            </div>
        </div>
    );
};

export default ErrorMessage;