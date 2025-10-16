import React, { useState } from 'react';




const Buttons = ({ pend, sub, revi , active , setActive}) => {

    return (
        <div className='text-end w-11/12 mx-auto mt-4'>
            <button onClick={()=>setActive("All")} className={`bg-pink-100 px-5 cursor-pointer rounded-l-xl py-2 ${active =="All" && 'bg-purple-600 text-white'}`}>All</button>
            <button  onClick={()=>setActive("Pending")}  className={`bg-pink-100 px-5 cursor-pointer  py-2 ${active =="Pending" && 'bg-purple-600 text-white'}`}>Pending</button>
            <button  onClick={()=>setActive("Submitted")}  className={`bg-pink-100 px-5 cursor-pointer  py-2 ${active =="Submitted" && 'bg-purple-600 text-white'}`}>Submitted</button>
            <button  onClick={()=>setActive("Reviewed")}  className={`bg-pink-100 px-5 cursor-pointer rounded-r-xl py-2 ${active =="Reviewed" && 'bg-purple-600 text-white'}`}>Reviewed</button>
        </div>
    );
};

export default Buttons;