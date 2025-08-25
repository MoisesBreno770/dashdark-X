import { useState } from 'react';
import IconHome from '../../assets/images/icons/home.svg?react';
import IconArrowDown from '../../assets/images/icons/arrowDown.svg?react';
import IconArrowRight from '../../assets/images/icons/arrowRight.svg?react';
import IconFeatures from '../../assets/images/icons/features.svg?react';
import IconUsers from '../../assets/images/icons/users.svg?react';
import IconPricing from '../../assets/images/icons/pricing.svg?react';
import IconIntegrations from '../../assets/images/icons/integrations.svg?react';
import { Link } from 'react-router-dom';

interface SubMenuItem {
  nome: string;
  link: string;
}

interface MenuItem {
  nome: string;
  link: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  submenu: SubMenuItem[];
}

const menuItems: MenuItem[] = [
  {
    nome: 'Dashboard',
    link: '/dashboard-analytics',
    icon: IconHome,
    submenu: [
      { nome: 'All pages', link: '#' },
      { nome: 'Reports', link: '#' },
      { nome: 'Products', link: 'products-list' },
      { nome: 'Task', link: '#' },
    ]
  },
  {
    nome: 'Features',
    link: '/features',
    icon: IconFeatures,
    submenu: [
      { nome: 'All pages', link: '#' },
      { nome: 'Contacts', link: '#' },
      { nome: 'Companies', link: '#' },
      { nome: 'Projects', link: '#' },
      { nome: 'Tasks', link: '#' },
      { nome: 'Board', link: 'board' },
      { nome: 'Table', link: '#' },
      { nome: 'Crypto', link: '#' },
      { nome: 'And many more pages!', link: '#' },
    ]
  },
  {
    nome: 'Users',
    link: '/users',
    icon: IconUsers,
    submenu: [
      { nome: 'Calendar', link: 'calendar'}
    ]
  },
  {
    nome: 'Pricing',
    link: '#',
    icon: IconPricing,
    submenu: []
  },
  {
    nome: 'Integrations',
    link: '#',
    icon: IconIntegrations,
    submenu: []
  }
];

export const NavBar = () => {
  const [openSubmenuIndex, setOpenSubmenuIndex] = useState<number | null>(null);

  const handleToggleSubmenu = (index: number) => {
    if (openSubmenuIndex === index) {
      setOpenSubmenuIndex(null);
    } else {
      setOpenSubmenuIndex(index);
    }
  };

  return (
    <nav className='px-[1.75rem]'>
      <ul className='flex flex-col gap-5'>
        {menuItems.map((item, index) => (
          <li key={index} className='flex flex-col w-full'>
            <div className='flex items-center justify-between'>
              <Link to={item.link} className='flex items-center space-x-1 group w-full'>
                <item.icon className='group-hover:text-[#CB3CFF] group-focus:text-[#CB3CFF]' />
                <span className='group-hover:text-[#CB3CFF] group-focus:text-[#CB3CFF] font-medium text-[14px]'>
                  {item.nome}
                </span>
              </Link>
              <span onClick={() => handleToggleSubmenu(index)} className='cursor-pointer ml-auto'>
                {openSubmenuIndex === index ? (
                  <IconArrowDown fill='none' className="transform transition-transform duration-300 w-[12px] h-[12px]" />
                ) : (
                  <IconArrowRight fill='none' className="transform transition-transform duration-300 w-[12px] h-[12px]" />
                )}
              </span>
            </div>

            {openSubmenuIndex === index && item.submenu.length > 0 && (
              <ul className='mt-4 flex flex-col space-y-1 w-full'>
                {item.submenu.map((subItem, subIndex) => (
                  <li key={subIndex} className='w-full'>
                    <Link to={`${item.link}/${subItem.link}`} className='hover:text-[#FFFFFF] block hover:bg-[#0A1330] focus:bg-[#0A1330] rounded-[4px] hover:border-l-3 hover:border-[#CB3CFF] focus:border-l-3 focus:border-[#CB3CFF] py-2 pl-4 w-full'>
                      <span className='text-[14px] font-medium'>{subItem.nome}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};
