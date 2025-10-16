import React from 'react';

const HeaderCard = ({dataLoad ,pandingData, submitted,reviwed}) => {
 
    
    return (
        <div className='grid gap-5 grid-cols-3 mx-auto w-11/12 mt-4'>
            <div>
                <div className="rounded-md p-7 text-white h-[250px] bg-gray-600 flex flex-col items-center justify-center">
                <p className="text-3xl">Pending</p>  <span className='text-2xl'>{pandingData.length}</span>  
                </div>
            </div>
            <div>
                <div className="rounded-md p-7 text-white h-[250px] bg-purple-700 flex flex-col items-center justify-center">
                  <p className="text-3xl">Submitted</p>  <span className='text-2xl'>{submitted.length}</span>   
                </div>
            </div>
            <div>
                <div className="rounded-md p-7 text-white h-[250px] bg-green-600 flex flex-col items-center justify-center">
                    <p className="text-3xl">Reviewed</p>  <span className='text-2xl'>{reviwed.length}</span> </div>
            </div>
        </div>
    );
};

export default HeaderCard;