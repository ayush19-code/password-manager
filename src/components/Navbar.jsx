import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-slate-800 text-white ' >
            <div className="mycontainer flex items-center px-4 justify-between py-5 h-14">

                <div className="logo font-bold text-white text-2xl">
                    <span className='text-green-500'>&lt;</span>
                    Pass
                    <span className='text-green-500'>OP/&gt;</span>
                </div>
                {/* <ul>
                    <li className='flex gap-4'>
                        <a className='hover:font-bold' href="">home</a>
                        <a className='hover:font-bold' href="">contact</a>
                        <a className='hover:font-bold' href="">about</a>
                    </li>
                </ul> */}
                <a href="https://github.com/ayush19-code" target="_blank" rel="noopener noreferrer">
                    <button className='text-white bg-green-700 my-5 rounded-full flex justify-between items-center ring-white ring-1'>
                        <img className='invert w-10 p-1' src="/icons/github.svg" alt="github logo" />
                        <span className='font-bold px-2'>Github</span>
                    </button>
                </a>
            </div>
        </nav>
    )
}

export default Navbar
