import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'
import { Bars3Icon } from "@heroicons/react/24/outline";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { XCircleIcon } from "@heroicons/react/24/outline";


const NavigationBar = () => {

    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    return (
        <header className='relative bg-black text-white p-5 border-b border-gray-700 z-50'>
            <div className='flex justify-between md:mx-5'>
                <h1 className='text-md font-bold flex items-center md:text-2xl cursor-pointer select-none' onClick={() => navigate('/')}>I LOVE GHIBLI</h1>

                <div className='flex'>

                    <div className='relative md:w-64 lg:mr-0 sm:mr-5'>
                        <MagnifyingGlassIcon className="h-6 w-6 text-gray-500 absolute top-1/2 left-3 -translate-y-1/2" />

                        <input type="text" value={search} onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                navigate(`/films?search=${search}`);
                            }
                        }} onChange={(e) => setSearch(e.target.value)} placeholder='Search a movie movie...' className='text-white placeholder:text-gray-400 border border-gray-500 p-4 rounded-lg text-sm placeholder:text-sm pr-0 md:pr-4 pl-10 focus:ring-1 transition-all duration-200 ease-out focus:ring-blue-500 focus:border-blue-500 focus:outline-none' />

                        {search.length > 0 && (
                            <button onClick={() => {
                                setSearch('');
                                navigate('/films');
                            }} className='absolute right-3 md:right-14 top-1/2 -translate-y-1/2 text-gray-400 '>
                                <XCircleIcon className="h-6 w-6 text-gray-500 hover:text-white cursor-pointer" />
                            </button>
                        )}
                    </div>

                    <nav className='hidden sm:flex gap-5 pt-3'>
                        <Link to='/' className='transition-colors duration-200 hover:text-blue-500 active:text-blue-500'>Home</Link>
                        <Link to='/films' className='transition-colors duration-200 hover:text-blue-500 active:text-blue-500'>Films</Link>
                        <Link to='/about' className='transition-colors duration-200 hover:text-blue-500 active:text-blue-500'>About Us</Link>
                    </nav>

                </div>


                <button className='sm:hidden cursor-pointer' onClick={() => setIsOpen(!isOpen)}>
                    <Bars3Icon className='w-6 h-6' />
                </button>
            </div>


            <div className={`sm:hidden absolute left-0 top-full w-full bg-black flex flex-col gap-4 text-center border-t border-gray-700 transition-all overflow-hidden duration-300 ease-out rounded-b-lg ${isOpen ? 'max-h-96 py-4 opacity-100' : 'max-h-0 py-0 opacity-0'}`}>
                <Link to='/' className='transition-colors duration-200 hover:text-blue-500 active:text-blue-500' onClick={() => setIsOpen(false)}>Home</Link>
                <Link to='/films' className='transition-colors duration-200 hover:text-blue-500 active:text-blue-500' onClick={() => setIsOpen(false)}>Films</Link>
                <Link to='/about' className='transition-colors duration-200 hover:text-blue-500 active:text-blue-500' onClick={() => setIsOpen(false)}>About Us</Link>
            </div>

        </header>
    );
}

export default NavigationBar;