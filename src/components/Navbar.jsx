import React, { useState, useRef, useEffect } from "react";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Button from './Button';
import { TiLocationArrow } from "react-icons/ti";
import {useWindowScroll} from 'react-use';


// Register plugin
gsap.registerPlugin(ScrollTrigger);

const navItems = ['Nexus', 'Vault', 'Prologue', 'About', 'Contact'];

const Navbar = () => {
    const [isAudioplaying, setIsAudioPlaying] = useState(false);
    const [isIndicatorActive, setIsIndicatorActive] = useState(false);
      const [lastScrollY, setLastScrollY] = useState(0);
      const [isNavVisible, setIsNavVisible] = useState(true);
    const navContainerRef = useRef(null);
    const audioElement = useRef(null);

    const {y: currentScrollY} = useWindowScroll();

    useEffect(() => {
        if(currentScrollY ===0 ){
            setIsNavVisible(true);;
            navContainerRef.current.classList.remove('floating-nav');
        }
        else if (currentScrollY > lastScrollY){
            setIsNavVisible(false);
            navContainerRef.current.classList.add('floating-nav');
        }
        else if (currentScrollY < lastScrollY) {
            setIsNavVisible(true);
            navContainerRef.current.classList.add('floating-nav');
        }


        setLastScrollY(currentScrollY);
    }, [currentScrollY, lastScrollY]);


    useEffect(() => {
        gsap.to(navContainerRef.current, {
            y: isNavVisible ? 0 : -100,
            opacity: isNavVisible ? 1 : 0,
            duration:0.2,
        });

    } ,[isNavVisible])

    const toggleAudioIndicator = () => {
        setIsAudioPlaying((prev) => !prev);
        setIsIndicatorActive((prev) => !prev);
    };

    useEffect(() => {
        if (isAudioplaying) {
            audioElement.current.play();
        } else {
            audioElement.current.pause();
        }
    }, [isAudioplaying]);

    return (
        <div ref={navContainerRef} className='fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6'>
            <header className='absolute top-1/2 w-full -translate-y-1/2'>
                <nav className='flex size-full items-center justify-between p-4'>
                    {/* Left: Logo and Button */}
                    <div className='flex items-center gap-7'>
                        <img src="/img/logo.png" alt='logo' className='w-10' />
                        <Button
                            id='product-button'
                            title='Products'
                            rightIcon={<TiLocationArrow />}
                            containerClass='bg-blue-50 md:flex hidden items-center justify-center gap-1'
                        />
                    </div>

                    {/* Right: Nav Items and Audio Button */}
                    <div className='hidden md:flex items-center gap-8'>
                        {navItems.map((item) => (
                            <a key={item} href={`#${item.toLowerCase()}`} className='nav-hover-btn'>
                                {item}
                            </a>
                        ))}
                        <button className='flex items-center space-x-0.5' onClick={toggleAudioIndicator}>
                            <audio ref={audioElement} className='hidden' src='/audio/loop.mp3' loop />
                            {[1, 2, 3, 4].map((bar) => (
                                <div
                                    key={bar}
                                    className={`indicator-line ${isIndicatorActive ? 'active' : ''}`}
                                    style={{ animationDelay: `${bar * 0.1}s` }}
                                />
                            ))}
                        </button>
                    </div>
                </nav>
            </header>
        </div>
    );
};

export default Navbar;
