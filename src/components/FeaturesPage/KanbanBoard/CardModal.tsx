import Modal from 'react-modal';
import { authors } from '@/data/authorsKanbanBoard';
import { useState, useEffect } from 'react';
import type { Author, ChecklistItem, Comment, FileAttachment, TaskType } from '@/types/kanban';
import { formatDate } from '@/utils/formatDate';
import { KanbanChecklist } from './Checklist';

interface CardModalProps {
    isOpen: boolean;
    newCardTitle: string;
    newCardDescription: string;
    newCardComment: Comment[];
    setNewCardTitle: React.Dispatch<React.SetStateAction<string>>;
    setNewCardDescription: React.Dispatch<React.SetStateAction<string>>;
    setNewCardFiles: React.Dispatch<React.SetStateAction<FileAttachment[]>>;
    handleSaveCard: (cardData: any) => void;
    handleDeleteCard: () => void;
    editingCard: { colId: string; cardIndex: number } | null;
    setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    selectedAuthors: Author[];
    setSelectedAuthors: React.Dispatch<React.SetStateAction<Author[]>>;
    setNewCardComment: React.Dispatch<React.SetStateAction<Comment[]>>;
    columns: any[];
    newCardFiles: FileAttachment[];
    newCardChecklist: ChecklistItem[];
    setNewCardChecklist: React.Dispatch<React.SetStateAction<ChecklistItem[]>>;
    newCardTaskType: TaskType;
    setNewCardTaskType: React.Dispatch<React.SetStateAction<TaskType>>;
}

export const CardModal = ({
    isOpen,
    newCardTitle,
    newCardDescription,
    newCardComment,
    setNewCardTitle,
    setNewCardDescription,
    handleSaveCard,
    handleDeleteCard,
    editingCard,
    setIsModalOpen,
    selectedAuthors,
    setSelectedAuthors,
    setNewCardComment,
    columns,
    newCardFiles,
    setNewCardFiles,
    newCardChecklist,
    setNewCardChecklist,
    newCardTaskType,
    setNewCardTaskType

}: CardModalProps) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [newCommentText, setNewCommentText] = useState('');

    const handleAddComment = () => {
        if (newCommentText.trim() === '') return;
        const newComment: Comment = {
            id: `${Date.now()}`,
            authorId: selectedAuthors[0]?.id || 'default-id',
            text: newCommentText,
            date: formatDate(new Date()),
        };
        setNewCardComment((prevComments) => [...prevComments, newComment]);
        setNewCommentText('');
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            const newFiles = Array.from(files).map(file => ({
                id: `${Date.now()}-${file.name}`,
                name: file.name,
                url: URL.createObjectURL(file),
                type: file.type,
            }));
            setNewCardFiles((prevFiles) => [...prevFiles, ...newFiles]);
        }
    };

    useEffect(() => {
        if (editingCard) {
            const { colId, cardIndex } = editingCard;
            const col = columns.find((c) => c.id === colId);
            const card = col ? col.cards[cardIndex] : null;

            if (card) {
                setNewCardTitle(card.title);
                setNewCardDescription(card.description || '');
                setSelectedAuthors(card.authors || []);
                setNewCardComment(card.comments || []);
                setNewCardFiles(card.files || []);
            }
        }
    }, [editingCard, columns, setNewCardTitle, setNewCardDescription, setSelectedAuthors, setNewCardComment, setNewCardFiles]);

    const handleSave = () => {
        if (newCardTitle.trim() === '') {
            alert('Card title is required!');
            return;
        }

        const authorPhotos = selectedAuthors.map((author) => author.photoUrl);

        console.log("Authors selected:", selectedAuthors);
        console.log("Photo URLs:", authorPhotos);
        console.log(newCardFiles);

        const cardData = {
            title: newCardTitle,
            description: newCardDescription,
            authorPhotos: authorPhotos,
            authors: selectedAuthors,
            comments: newCardComment,
            files: newCardFiles,
        };

        console.log("Card data to save:", cardData);

        handleSaveCard(cardData);

        setSelectedAuthors([]);
        setNewCardComment([]);
        setNewCardFiles([]);
    };

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={() => setIsModalOpen(false)}
            contentLabel="Card Modal"
            className="fixed inset-0 flex flex-col items-center justify-center p-5 z-[100000] overflow-y-auto"
            overlayClassName="fixed inset-0 bg-black bg-opacity-50 z-[100000] overflow-y-auto"
        >
            <div className='w-full xl:w-[1200px] h-full flex flex-col gap-5 p-[1rem]'>
                <p className='font-medium text-[20px] text-[#FFFFFF]'>{editingCard ? 'Edit Card' : 'Add New Card'}</p>

                <div className='flex flex-col xl:flex-row xl:items-center justify-between gap-5'>
                    <input
                        type="text"
                        placeholder="Card Title"
                        value={newCardTitle}
                        onChange={(e) => setNewCardTitle(e.target.value)}
                        className="w-full p-[8px] mb-[10px] border border-gray-300"
                    />

                    <input
                        type="text"
                        placeholder="Card Description"
                        value={newCardDescription}
                        onChange={(e) => setNewCardDescription(e.target.value)}
                        className="w-full p-[8px] mb-[10px] border border-gray-300"
                    />
                </div>

                <div className="flex flex-col gap-5">
                    <div>
                        <h3>Select Authors</h3>
                        <input
                            type="text"
                            placeholder="Search authors..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded"
                        />
                    </div>

                    <div className="">
                        {authors.filter((author) =>
                            author.name.toLowerCase().includes(searchQuery.toLowerCase())
                        ).map((author) => (
                            <div key={author.id} className="flex items-center space-x-2">
                                <img
                                    src={author.photoUrl}
                                    alt={author.name}
                                    className="w-8 h-8 rounded-full"
                                />
                                <label className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={selectedAuthors.some(a => a.id === author.id)}
                                        onChange={() => {
                                            setSelectedAuthors((prevAuthors) => {
                                                if (prevAuthors.some(a => a.id === author.id)) {
                                                    return prevAuthors.filter(a => a.id !== author.id);
                                                } else {
                                                    return [...prevAuthors, author];
                                                }
                                            });
                                        }}
                                    />
                                    <span className="ml-2">{author.name}</span>
                                </label>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="">
                    <h3>Task Type</h3>
                    <select
                        value={newCardTaskType || ''}
                        onChange={(e) => setNewCardTaskType(e.target.value as TaskType)}
                        className="w-full p-2 border border-gray-300 rounded"
                    >
                        <option value="">Select Task Type</option>
                        <option value="Development">Development</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Design">Design</option>
                    </select>
                </div>

                <div className="mb-4">
                    <h3>Upload Files</h3>
                    <input
                        type="file"
                        multiple
                        onChange={handleFileChange}
                        className="w-full p-2 mb-4 border border-gray-300 rounded"
                    />
                    <div>
                        {newCardFiles.length > 0 && (
                            <ul>
                                {newCardFiles.map((file) => (
                                    <li key={file.id}>
                                        <a href={file.url} target="_blank" rel="noopener noreferrer">
                                            {file.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
                <div>
                    <h3>Add List</h3>
                    <KanbanChecklist mode='modal' items={newCardChecklist} setItems={setNewCardChecklist} />

                </div>

                <div className="flex flex-col gap-5">
                    <div>
                        <h3>Add Comment</h3>
                        <input
                            type="text"
                            placeholder="Type a comment"
                            value={newCommentText}
                            onChange={(e) => setNewCommentText(e.target.value)}
                            className="w-full p-[8px] border border-gray-300"
                        />
                        <button
                            onClick={handleAddComment}
                            className="cursor-pointer bg-blue-500 text-white py-1 px-4 rounded mt-2"
                        >
                            Add Comment
                        </button>
                    </div>


                    <div>
                        {newCardComment.map((comment) => (
                            <div key={comment.id} className="mb-2">
                                <p><strong>{comment.text}</strong></p>
                                <p className="text-gray-500">{comment.date}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-between">
                    <button onClick={handleSave} className="cursor-pointer bg-green-600 text-white py-1.5 px-2.5 border-0 rounded">
                        Save
                    </button>
                    {editingCard && (
                        <button onClick={handleDeleteCard} className="cursor-pointer bg-red-600 text-white py-1.5 px-2.5 border-0 rounded-md">
                            Delete
                        </button>
                    )}
                    <button onClick={() => setIsModalOpen(false)} className="cursor-pointer py-[6px] px-[10px]">
                        Cancel
                    </button>
                </div>
            </div>
        </Modal>
    );
};
