import { Droppable } from 'react-beautiful-dnd';
import { Card } from './Card';
import IconAddCardKanbanBoard from '../../../assets/images/icons/addCardKanbanBoard.svg?react';
import IconDotsVertical from '../../../assets/images/icons/dotsVertical.svg?react';
import type { ChecklistItem, Comment, TaskType } from '@/types/kanban';

interface CardData {
    id: string;
    title: string;
    description?: string;
    authors?: Author[];
    comments?: Comment[];
    checklist?: ChecklistItem[];
    taskType?: TaskType;
}

interface Author {
    id: string;
    name: string;
    photoUrl: string;
}

interface ColumnProps {
    column: { id: string; title: string; cards: CardData[] };
    openModalToAdd: (colId: string) => void;
    openModalToEdit: (colId: string, index: number) => void;
}

export const Column = ({ column, openModalToAdd, openModalToEdit }: ColumnProps) => {
    return (
        <Droppable droppableId={column.id}>
            {(provided) => (
                <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className='flex flex-col gap-5 flex-1 min-h-[200px]:'
                >
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center gap-[6px]'>
                            <p className='font-medium text-[14px]'>{column.title}</p>
                            <div className='flex items-center justify-center rounded-[2px] bg-[#575DFF]/20 px-[6px] py-[1px] w-[16px] h-[16px] border-[0.6px] border-[#575DFF]/50'>
                                <p className='font-medium text-[10px]'>{column.cards.length}</p>
                            </div>
                        </div>
                        <IconDotsVertical className='cursor-pointer' />
                    </div>

                    <button
                        onClick={() => openModalToAdd(column.id)}
                        className='flex items-center justify-center h-[49.5px] w-full rounded-[8px] border-[0.6px] border-[#343B4F] bg-[#0B1739] text-[#FFF] cursor-pointer'
                    >
                        <IconAddCardKanbanBoard />
                    </button>
                    {column.cards.map((card, index) => (
                        <Card
                            key={card.id}
                            colId={column.id}
                            card={card}
                            index={index}
                            openModalToEdit={openModalToEdit}
                        />
                    ))}
                    {provided.placeholder}
                </div>
            )}
        </Droppable>
    );
};
