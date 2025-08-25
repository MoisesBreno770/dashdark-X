import { useState } from 'react';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import IconClose from '../../assets/images/icons/close.svg?react';
import visa from '../../assets/images/visa.png';
import mastercard from '../../assets/images/mastercard.png';
import americanExpress from '../../assets/images/americanExpress.png';
import IconAddPayment from '../../assets/images/icons/addPayment.svg?react';

type CardInfo = {
    id: string;
    logo: string;
    brand: string;
    last4: string;
    expiry: string;
};

const data: CardInfo[] = [
    { id: '1', logo: visa, brand: 'VISA', last4: '8092', expiry: '12/26' },
    { id: '2', logo: mastercard, brand: 'Mastercard', last4: '8092', expiry: '12/26' },
    { id: '3', logo: americanExpress, brand: 'American Express', last4: '8092', expiry: '12/26' },
];

export const PaymentMethods = () => {
    const [cards, setCards] = useState<CardInfo[]>(data);
    const [selectedCardId, setSelectedCardId] = useState<string>('1');
    const [open, setOpen] = useState(false);
    const [newCard, setNewCard] = useState<{ logo: string, brand: string; last4: string; expiry: string }>({ logo: '', brand: '', last4: '', expiry: '' });

    const handleAddCard = () => {
        const id = Date.now().toString();
        setCards([
            ...cards,
            { id, logo: newCard.logo, brand: newCard.brand, last4: newCard.last4, expiry: newCard.expiry },
        ]);
        setNewCard({ logo: '', brand: '', last4: '', expiry: '' });
        setOpen(false);
    };

    const handleRemoveCard = (id: string) => {
        const updated = cards.filter((c) => c.id !== id);
        setCards(updated);
        if (selectedCardId === id && updated.length > 0) {
            setSelectedCardId(updated[0].id);
        }
    };

    return (
        <div className="">
            <RadioGroup value={selectedCardId} onValueChange={setSelectedCardId} className="space-y-2">
                {cards.map((card) => (
                    <div
                        key={card.id}
                        className={`relative border p-4 rounded-[8px] flex items-center justify-between ${selectedCardId === card.id
                            ? 'border-[0.6px] border-[#575DFF]/80 bg-[#575DFF]/20'
                            : 'border-gray-600 bg-transparent'
                            }`}
                    >
                        <label className="flex items-center gap-3 cursor-pointer w-full">
                            <RadioGroupItem
                                value={card.id}
                                className={`w-[14px] h-[14px] rounded-full border-2 ${selectedCardId === card.id
                                    ? 'bg-[#575DFF]/50 border-[0.6px] border-[#CB3CFF]'
                                    : 'bg-[#0A1330] border-[0.6px] border-[#343B4F]'  
                                    }`}
                            />
                            <div className='flex items-stretch gap-[6px]'>
                                <img src={card.logo} alt={card.brand} width={40} height={28}/>
                                <div>
                                    <p className="font-medium text-[10px] text-[#FFFFFF]">{card.brand} **** {card.last4}</p>
                                    <p className="font-medium text-[10px] text-[#AEB9E1]">Expires on {card.expiry}</p>
                                </div>

                            </div>
                        </label>
                        <IconClose onClick={() => handleRemoveCard(card.id)} />
                    </div>
                ))}
            </RadioGroup>


            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button className="cursor-pointer font-medium text-[12px] text-[#AEB9E1] has-[>svg]:px-0 bg-transparent px-0 hover:bg-transparent">
                        <IconAddPayment /> Add a new payment method
                    </Button>
                </DialogTrigger>
                <DialogContent className="bg-[#081028] border border-gray-700">
                    <DialogHeader >
                        <DialogTitle>Add New Card</DialogTitle>
                    </DialogHeader>

                    <div className="space-y-3">
                        <Input
                            placeholder="Brand (VISA, Mastercard...)"
                            value={newCard.brand}
                            onChange={(e) => setNewCard({ ...newCard, logo: e.target.value })}
                        />
                        <Input
                            placeholder="Brand (VISA, Mastercard...)"
                            value={newCard.brand}
                            onChange={(e) => setNewCard({ ...newCard, brand: e.target.value })}
                        />
                        <Input
                            placeholder="Last 4 digits"
                            maxLength={4}
                            value={newCard.last4}
                            onChange={(e) => setNewCard({ ...newCard, last4: e.target.value })}
                        />
                        <Input
                            placeholder="Expiry (MM/YY)"
                            value={newCard.expiry}
                            onChange={(e) => setNewCard({ ...newCard, expiry: e.target.value })}
                        />
                    </div>

                    <DialogFooter>
                        <Button onClick={handleAddCard} disabled={!newCard.brand || !newCard.last4 || !newCard.expiry}>
                            Add Card
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};
