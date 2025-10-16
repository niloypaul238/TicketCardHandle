import React from 'react';

const Navbar = () => {
    return (
        <div className=" py-4  bg-white shadow-sm">
            <div className='w-11/12 flex items-center mx-auto'>
                <div className="w-[50%]">
                <a className=" text-xl">daisyUI</a>
                </div>
                <div className="w-[50%] flex gap-5 items-center justify-between">
                    <ul className='flex gap-10 justify-between'>
                        <li>Home</li>
                        <li>Faculty</li>
                        <li>Students</li>
                        <li>Contact</li>
                    </ul>
                    <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:cursor-pointer">+ New Assignment</button>
                </div>
            </div>
            
        </div>
    );
};

export default Navbar;