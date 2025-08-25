import { useState } from 'react';
import IconArrowDown from '../../assets/images/icons/arrowDown.svg?react';
import IconArrowRight from '../../assets/images/icons/arrowRight.svg?react';
import IconSettings from '../../assets/images/icons/settings.svg?react';
import IconTemplatePages from '../../assets/images/icons/templatePages.svg?react';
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
    nome: 'Settings',
    link: '#',
    icon: IconSettings,
    submenu: [
      { nome: 'All pages', link: '#' },
      { nome: 'Settings V1', link: '#' },
      { nome: 'Settings V2', link: '#' },
      { nome: 'Settings V3', link: '#' },
    ]
  },
  {
    nome: 'Template pages',
    link: '#',
    icon: IconTemplatePages,
    submenu: []
  },
];

export const NavBarAfterLine = () => {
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
                    <Link to={subItem.link} className='hover:text-[#FFFFFF] block hover:bg-[#0A1330] focus:bg-[#0A1330] rounded-[4px] hover:border-l-3 hover:border-[#CB3CFF] focus:border-l-3 focus:border-[#CB3CFF] py-2 pl-4 w-full'>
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
