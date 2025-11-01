import React, { Suspense } from 'react';
import App from '../App/App';

const Apps = ({ data }) => {
    return (
        <div className=''>
            <div className='grid grid-cols-4 gap-9 w-full bg-[#f5f5f5] pb-42 place-items-center'>
            <Suspense fallback={<span>Loading...</span>}>
            {
                data.map((singleApps) => <App key={singleApps.id} singleApps={singleApps}></App>)
            }

        </Suspense>
        </div>
        </div>
    );
};

export default Apps;