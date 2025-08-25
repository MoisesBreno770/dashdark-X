import { useState, useEffect } from 'react';
import { Draggable } from 'react-beautiful-dnd';
import IconDots from '../../../assets/images/icons/dots.svg?react';
import type { Author, ChecklistItem, Comment, FileAttachment, TaskType } from '@/types/kanban';
import { KanbanChecklist } from './Checklist';
import IconChat from '../../../assets/images/icons/chat.svg?react';
import IconClipFile from '../../../assets/images/icons/clipFile.svg?react';
import { TaskTypeTag } from './TaskTypeTag';

interface CardProps {
    colId: string;
    card: {
        id: string;
        title: string;
        description?: string;
        authors?: Author[];
        comments?: Comment[];
        files?: FileAttachment[];
        checklist?: ChecklistItem[];
        taskType?: TaskType;
    };
    index: number;
    openModalToEdit: (colId: string, index: number) => void;
}

export const Card = ({ colId, card, index, openModalToEdit }: CardProps) => {
    const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(card.checklist || []);

    useEffect(() => {
        if (card.checklist) {
            setChecklistItems(card.checklist);
        }
    }, [card.checklist]);

    return (
        <Draggable draggableId={card.id} index={index}>
            {(provided) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={{
                        ...provided.draggableProps.style,
                    }}
                    className="flex flex-col gap-5 mb-[10px] select-none py-[20px] px-[24px] min-h-[50px] bg-[#0B1739] text-[#FFFFFF] rounded-[12px] border-[0.6px] border-[#343B4F]"
                >
                    <div className='flex items-center justify-between'>

                        <div className="flex">
                            {card.authors && card.authors.length > 0 ? (
                                <>
                                    {
                                        card.authors.map((author) => (
                                            <img
                                                key={author.id}
                                                src={author.photoUrl}
                                                alt={author.name}
                                                className="w-6 h-6 rounded-[800px] border border-[#0B1739]"
                                            />
                                        ))
                                    }
                                </>
                            ): (
                                <span className='font-medium text-[10px] text-[#AEB9E1]'>No one assigned to this task.</span>
                            )}
                        </div>

                        <div className='flex items-center gap-2'>
                            <div className='flex items-center gap-[3px]'>
                                <IconChat />
                                <span className='font-medium text-[10px] text-[#AEB9E1]'>{card.comments && card.comments.length > 0 ? card.comments.length : '0'}</span>
                            </div>

                            <div className='flex items-center gap-[3px]'>
                                <IconClipFile />
                                <span className='font-medium text-[10px] text-[#AEB9E1]'>{card.files && card.files?.length > 0 ? card.files.length : '0'}</span>
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-col gap-1'>
                        <span className='font-semibold text-[12px] text-[#FFFFFF]'>{card.title}</span>
                        <span className='font-medium text-[12px] text-[#AEB9E1]'>{card.description ? card.description : 'No description available.'}</span>
                    </div>


                    {checklistItems.length > 0 && (
                        <KanbanChecklist
                            mode="card"
                            items={checklistItems}
                            setItems={setChecklistItems}
                        />
                    )}

                    <div className='flex items-center justify-between mt-1'>
                        <div>
                            {card.taskType ? (
                                <TaskTypeTag taskType={card.taskType} />
                            ): (
                                <span className='font-medium text-[10px] text-[#AEB9E1]'>No task type assigned.</span>
                            )}
                        </div>

                        <IconDots onClick={() => openModalToEdit(colId, index)} />
                    </div>

                </div>
            )}
        </Draggable>
    );
};
