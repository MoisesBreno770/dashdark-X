import { Link } from 'react-router-dom';

export const Button = () => {
    return (
        <Link to="/users/register" className='cursor-pointer outline-none flex items-center justify-center rounded-[4px] bg-[#CB3CFF] w-[137px] h-[30px]'>
            <span className='font-medium text-[10px] text-[#FFFFFF]'>Add user</span>
        </Link>
    )
}
