import { useState } from "react";
import IconCheck from '../../../assets/images/icons/checkBox.svg?react';

export interface ChecklistItem {
    id: string;
    text: string;
    done: boolean;
}

interface KanbanChecklistProps {
    mode: 'card' | 'modal';
    items: ChecklistItem[];
    setItems: React.Dispatch<React.SetStateAction<ChecklistItem[]>>;
}

export const KanbanChecklist = ({ mode, items, setItems }: KanbanChecklistProps) => {
    console.log(`Aqui aparece essa @## ${items}`)
    const [inputValue, setInputValue] = useState("");

    const generateId = () => {
        return `id-${new Date().getTime()}-${Math.floor(Math.random() * 1000)}`;
    };

    const handleAddItem = () => {
        if (inputValue.trim()) {
            const newItem: ChecklistItem = {
                id: generateId(),
                text: inputValue,
                done: false,
            };
            setItems([...items, newItem]);
            setInputValue("");
        }
    };

    const toggleCheck = (id: string) => {
        const newItems = items.map((item) =>
            item.id === id ? { ...item, done: !item.done } : item
        );
        setItems(newItems);
    };

    const handleDeleteItem = (id: string) => {
        const filteredItems = items.filter((item) => item.id !== id);
        setItems(filteredItems);
    };

    return (
        <div>
            {mode === 'modal' && (
                <div>
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleAddItem()}
                        placeholder="Digite um item..."
                        className="border p-2 mb-4 w-full"
                    />
                    <button
                        onClick={handleAddItem}
                        className="bg-blue-500 text-white p-2 rounded"
                    >
                        Adicionar Item
                    </button>
                </div>
            )}

            <div className="mt-4">
                {items.map((item) => (
                    <div key={item.id} className="flex items-center mb-2">
                        <div
                            onClick={() => toggleCheck(item.id)}
                            className={`w-3 h-3 rounded-[2px] flex items-center justify-center cursor-pointer transition-colors duration-150 ${item.done ? 'bg-[#CB3CFF] border-[0.4px] border-[#CB3CFF]' : 'bg-transparent border-[0.4px] border-[#7E89AC]'}`}
                        >
                            {item.done && <IconCheck className="w-[6px] h-[6px]" />}
                        </div>

                        <span className={`ml-1 font-medium text-[12px] text-[#AEB9E1] ${item.done ? ' text-[#FFFFFF]' : ''}`}>
                            {item.text}
                        </span>

                        {mode === 'modal' && (
                            <div className="ml-4">
                                <button 
                                    className="text-blue-500"
                                    onClick={() => alert('Função de editar em construção!')}
                                >
                                    Editar
                                </button>
                                <button 
                                    className="ml-2 text-red-500"
                                    onClick={() => handleDeleteItem(item.id)}
                                >
                                    Excluir
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};