import { Link } from 'react-router-dom'
import logoIcon from '../../assets/images/logoIcon.png'

export const Logo = () => {
    return (
        <Link to='/'>
            <div className='flex items-center gap-[6.23px]'>
                <img src={logoIcon} alt="Icon Logo" width={26} height={26} />
                <p className='text-[20px] text-[#FFFFFF] font-semibold'>Dashdark X</p>
            </div>
        </Link>
    )
}