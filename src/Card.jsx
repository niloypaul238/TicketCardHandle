import React from 'react';

const Card = ({singleCard , cardHandle}) => {
    return (
        <div className='rounded border text-center bg-gray-100 p-2 cursor-pointer hover:border-red-400 duration-300 ease-in' onClick={()=>cardHandle(singleCard)}>
            <img className='h-30 w-30 rounded-full mx-auto ' src={singleCard.userImg} alt="" />
            <p className='text-2xl mb-3'>{singleCard.requestedBy}</p>
            <div className='flex justify-between'>
                <p className='text-lg'>{singleCard.assignedTo}</p>
                <div className='flex gap-x-5'>
                    <p className={`${singleCard.priority == "High" && 'text-red-600 bg-red-100'}
                        ${singleCard.priority == "Medium" && 'text-green-600 bg-green-100'}
                        ${singleCard.priority == "Low" && 'text-yellow-600 bg-yellow-100'}
                    `}>{singleCard.priority}</p>
                    <p className={`
                    
                        ${singleCard.status == "Submitted" && 'text-red-600 bg-red-100'}
                        ${singleCard.status == "Reviewed" && 'text-green-600 bg-green-100'}
                        ${singleCard.status == "Pending" && 'text-yellow-600 bg-yellow-100'}
                    `}

                    >{singleCard.status}</p>
                </div>
            </div>
        </div>
    );
};

export default Card;