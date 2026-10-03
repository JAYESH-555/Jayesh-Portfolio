import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { styles } from '../styles';
import { navLinks } from '../constants';
import { menu, close, sharinganv } from '../assets';

const Navbar = () => {

  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);

  return (

    <nav
  className={`${styles.paddingX} w-full flex items-center py-5 fixed top-0 z-20 bg-primary`}
>
  <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
    <Link
      to="/"
      className="flex items-center gap-2"
      onClick={() => {
        setActive("");
        window.scrollTo(0, 0);
      }}
    >
      {/* Replace the img tag with video */}
      <video
        style={{
          filter: 'brightness(1.5) contrast(1.2)',
        }}
        className="w-12 h-12 object-contain"
        src={sharinganv}
        autoPlay
        loop
        muted
      />
      {/* <p className="text-white text-[30px] font-bold cursor-pointer flex">
        Jayesh &nbsp;
      </p> */}
      <p
        className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-600 to-red-700 text-[34px] font-extrabold cursor-pointer flex relative"
        style={{
          fontFamily: "'Bree Serif', serif",
          textShadow: `
            0 0 15px rgba(255, 0, 0, 0.8), 
            0 0 30px rgba(255, 0, 0, 0.6),
            0 0 45px rgba(255, 0, 0, 0.4)`,
          animation: "glow 2s infinite",
        }}
      >
        Jayesh&nbsp;
        <span
          className="absolute -bottom-2 left-0 w-full h-[2px] bg-gradient-to-r from-red-500 via-pink-600 to-red-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-in-out"
        />
    </p>

    </Link>
    <ul className="list-none hidden sm:flex flex-row gap-10">
      {navLinks.map((link) => (
        <li
          key={link.id}
          className={`${active === link.title
              ? "text-white"
              : "text-secondary"
            } hover:text-white text-[18px] font-medium cursor-pointer`}
          onClick={() => setActive(link.title)}
        >
          <a href={`#${link.id}`}>{link.title}</a>
        </li>
      ))}
    </ul>

    <div className="sm:hidden flex flex-1 justify-end items-center">
      <img
        src={toggle ? close : menu}
        alt="menu"
        className="w-[28px] h-[28px] object-contain cursor-pointer"
        onClick={() => setToggle(!toggle)}
      />

      <div className={`${!toggle ? 'hidden' : 'flex'} p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}>
        <ul className="list-none flex justify-end items-start flex-col gap-4">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${active === link.title
                  ? "text-white"
                  : "text-secondary"
                } font-poppins font-medium cursor-pointer text-[16px]`}
              onClick={() => {
                  setToggle(!toggle);
                  setActive(link.title);
                }}
            >
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>

  </div>
</nav>

    // <nav
    //   className={`${styles.paddingX} w-full flex items-center py-5 fixed top-0 z-20 bg-primary`}
    // >
    //   <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
    //     <Link
    //       to="/"
    //       className="flex items-center gap-2"
    //       onClick={() => {
    //         setActive("");
    //         window.scrollTo(0, 0);
    //       }}
    //     >

    //       <img src={man} alt="logo" className="w-12 h-12 object-contain" />
    //       <p className='text-white text-[30px] font-bold cursor-pointer flex '>
    //         Jayesh &nbsp;
    //       </p>
    //     </Link>
    //     <ul className="list-none hidden sm:flex flex-row gap-10">
    //       {navLinks.map((link) => (
    //         <li
    //           key={link.id}
    //           className={`${active === link.title
    //               ? "text-white"
    //               : "text-secondary"
    //             } hover:text-white text-[18px] font-medium cursor-pointer`}
    //           onClick={() => setActive(link.title)}
    //         >
    //           <a href={`#${link.id}`}>{link.title}</a>
    //         </li>
    //       ))}
    //     </ul>

    //     <div className="sm:hidden flex flex-1 justify-end items-center">
    //       <img
    //         src={toggle ? close : menu}
    //         alt="menu"
    //         className="w-[28px] h-[28px] object-contain cursor-pointer"
    //         onClick={() => setToggle(!toggle)}
    //       />

    //       <div className={`${!toggle ? 'hidden' : 'flex'} p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}>
    //         <ul className="list-none flex justify-end items-start flex-col gap-4">
    //           {navLinks.map((link) => (
    //             <li
    //               key={link.id}
    //               className={`${active === link.title
    //                   ? "text-white"
    //                   : "text-secondary"
    //                 } font-poppins font-medium cursor-pointer text-[16px]`}
    //               onClick={() => {
    //                   setToggle(!toggle);
    //                   setActive(link.title);
    //                 }
    //               }
    //             >
    //               <a href={`#${link.id}`}>{link.title}</a>
    //             </li>
    //           ))}
    //         </ul>
    //       </div>
    //     </div>

    //   </div>
    // </nav>
  )
}

export default Navbar;