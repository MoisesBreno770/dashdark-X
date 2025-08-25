import { useState } from 'react';
import { DragDropContext, type DropResult } from 'react-beautiful-dnd';
import { Column } from './Column';
import { CardModal } from './CardModal';
import { type Comment, type Author, type ColumnType, type FileAttachment, type ChecklistItem, type TaskType } from '@/types/kanban';
import { arrayCompleted, arrayInProgress, arrayToDo } from '@/data/authorsKanbanBoard';

export const KanbanBoardWrapper = () => {
    const [columns, setColumns] = useState<ColumnType[]>([
        { id: '1', title: 'To do', cards: [...arrayToDo] },
        { id: '2', title: 'In progress', cards: [...arrayInProgress] },
        { id: '3', title: 'Completed', cards: [...arrayCompleted] },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newCardTitle, setNewCardTitle] = useState('');
    const [newCardDescription, setNewCardDescription] = useState('');
    const [selectedColumnId, setSelectedColumnId] = useState('1');
    const [newCardComment, setNewCardComment] = useState<Comment[]>([]);
    const [editingCard, setEditingCard] = useState<{ colId: string; cardIndex: number } | null>(null);
    const [selectedAuthors, setSelectedAuthors] = useState<Author[]>([]);
    const [newCardFiles, setNewCardFiles] = useState<FileAttachment[]>([]);
    const [newCardChecklist, setNewCardChecklist] = useState<ChecklistItem[]>([]);
    const [newCardTaskType, setNewCardTaskType] = useState<TaskType>(null);

    const onDragEnd = (result: DropResult) => {
        const { source, destination } = result;
        if (!destination) return;

        const sourceColIndex = columns.findIndex(c => c.id === source.droppableId);
        const destColIndex = columns.findIndex(c => c.id === destination.droppableId);
        if (sourceColIndex === -1 || destColIndex === -1) return;

        const sourceCol = columns[sourceColIndex];
        const destCol = columns[destColIndex];
        const card = sourceCol.cards[source.index];

        const newSourceCards = [...sourceCol.cards];
        newSourceCards.splice(source.index, 1);

        const newDestCards = [...destCol.cards];
        newDestCards.splice(destination.index, 0, card);

        const newColumns = [...columns];
        newColumns[sourceColIndex] = { ...sourceCol, cards: newSourceCards };
        newColumns[destColIndex] = { ...destCol, cards: newDestCards };

        setColumns(newColumns);
    };

    const openModalToAdd = (colId: string) => {
        setSelectedColumnId(colId);
        setNewCardTitle('');
        setEditingCard(null);
        setSelectedAuthors([]);
        setNewCardFiles([]);
        setNewCardChecklist([]);
        setNewCardTaskType(null);
        setIsModalOpen(true);
    };

    const openModalToEdit = (colId: string, index: number) => {
        const card = columns.find(c => c.id === colId)?.cards[index];
        if (!card) return;
        setSelectedColumnId(colId);
        setNewCardTitle(card.title);
        setEditingCard({ colId, cardIndex: index });
        setSelectedAuthors(card.authors || []);
        setNewCardFiles(card.files || []);
        setNewCardChecklist(card.checklist || []);
        setNewCardTaskType(card.taskType || null);
        setIsModalOpen(true);
    };

    const handleSaveCard = () => {
        if (!newCardTitle.trim()) return;

        const newCols = [...columns];
        const colIndex = newCols.findIndex(c => c.id === selectedColumnId);

        if (editingCard) {
            newCols[colIndex].cards[editingCard.cardIndex] = {
                ...newCols[colIndex].cards[editingCard.cardIndex],
                title: newCardTitle,
                description: newCardDescription,
                authors: selectedAuthors,
                comments: newCardComment,
                files: newCardFiles,
                checklist: newCardChecklist,
                taskType: newCardTaskType,
            };
        } else {
            newCols[colIndex].cards.push({
                id: `card-${Date.now()}`,
                title: newCardTitle,
                description: newCardDescription,
                authors: selectedAuthors,
                comments: newCardComment,
                files: newCardFiles,
                checklist: newCardChecklist,
                taskType: newCardTaskType,
            });
        }

        setColumns(newCols);
        setIsModalOpen(false);
        setNewCardTitle('');
        setNewCardDescription('');
        setEditingCard(null);
        setNewCardFiles([]);
    };

    const handleDeleteCard = () => {
        if (!editingCard) return;
        const newCols = [...columns];
        const colIndex = newCols.findIndex(c => c.id === editingCard.colId);
        newCols[colIndex].cards.splice(editingCard.cardIndex, 1);
        setColumns(newCols);
        setIsModalOpen(false);
        setEditingCard(null);
        setNewCardTitle('');
    };

    return (
        <div className="flex flex-col sm:flex-row gap-[30px] w-full">
            <DragDropContext onDragEnd={onDragEnd}>
                {columns.map((col) => (
                    <Column
                        key={col.id}
                        column={col}
                        openModalToAdd={openModalToAdd}
                        openModalToEdit={openModalToEdit}
                    />
                ))}
            </DragDropContext>

            <CardModal
                isOpen={isModalOpen}
                newCardTitle={newCardTitle}
                newCardComment={newCardComment}
                newCardDescription={newCardDescription}
                newCardFiles={newCardFiles}
                setNewCardTitle={setNewCardTitle}
                setNewCardDescription={setNewCardDescription}
                setNewCardComment={setNewCardComment}
                setNewCardFiles={setNewCardFiles}
                handleSaveCard={handleSaveCard}
                handleDeleteCard={handleDeleteCard}
                editingCard={editingCard}
                setIsModalOpen={setIsModalOpen}
                selectedAuthors={selectedAuthors}
                setSelectedAuthors={setSelectedAuthors}
                columns={columns}
                newCardChecklist={newCardChecklist}
                setNewCardChecklist={setNewCardChecklist}
                newCardTaskType={newCardTaskType}
                setNewCardTaskType={setNewCardTaskType}
            />
        </div>
    );
};
