import userJohnCarter from '../../assets/images/userTeamProgressJohnCarter.png';
import userTeamProgressSophieMoore from '../../assets/images/userTeamProgressSophieMoore.png';
import userTeamProgressMattCannon from '../../assets/images/userTeamProgressMattCannon.png';

const data = [
    { imgProfile: userJohnCarter, name: 'JohnCarter', email: 'contact@johncarter.com', progress: '60' },
    { imgProfile: userTeamProgressSophieMoore, name: 'Sophie Moore', email: 'contact@sophiemoore.com', progress: '33' },
    { imgProfile: userTeamProgressMattCannon, name: 'Matt Cannon', email: 'contact@mattcannon.com', progress: '75' },
]

export const TeamProgress = () => {
    return (
        <div className="p-[2rem] flex flex-col gap-[23px] w-full rounded-[12px] bg-[#0B1739] h-full">
            <p className="font-medium text-[16px] text-[#FFFFFF]">Team Progress</p>


            <div className="flex flex-col gap-5">
                {data.map((people, index) => (
                    <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-[7px]">
                            <img src={people.imgProfile} alt={`Image user profile ${people.name}`} width={28} height={28} />
                            <div>
                                <p className='font-medium text-[10px] text-[#FFFFFF]'>{people.name}</p>
                                <p className='font-medium text-[10px]'>{people.email}</p>
                            </div>
                        </div>
                        <p className='font-medium text-[12px] text-[#FFFFFF]'>{people.progress}%</p>
                    </div>
                ))}
            </div>
        </div>
    )
}