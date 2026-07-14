import { Check, Palette } from 'lucide-react';
import React, { useState } from 'react'

const ColorPicker = ({ selectedColor, onChange }) => {

    const colors = [
        { name: "blue", value: "#006aecff" },
        { name: "red", value: "#ff3b30ff" },
        { name: "green", value: "#34c759ff" },
        { name: "purple", value: "#af52deff" },
        { name: "orange", value: "#ff9500ff" },
        { name: "teal", value: "#5ac8faff" },
        { name: "indigo", value: "#5856d6ff" },
        { name: "black", value: "#000000ff" },
    ]

    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className='relative'>
            <button className='flex items-center gap-1 text-sm text-purple-600 bg-gradient-to-br from-purple-50 to-purple-100 ring-purple-300 hover:ring transition-all px-3 py-2 rounded-lg' onClick={() => setIsOpen(!isOpen)}>
                <Palette size={16}/><span className="max-sm:hidden">Colours</span>
            </button>
            {isOpen && (
                <div className='absolute top-full w-40 p-3 mt-2 grid grid-cols-4 gap-3 z-10 bg-white rounded-md border border-gray-200 shadow-sm'>
                    {colors.map((color) => (
                        <div
                            key={color.value}
                            className='relative cursor-pointer group flex flex-col items-center'
                            onClick={() => onChange(color.value)}
                            role="button"
                            aria-label={`Select ${color.name}`}
                        >
                            <div
                                className="w-12 h-12 rounded-full border-2 border-transparent group-hover:border-black/25 transition-colors"
                                style={{ backgroundColor: color.value }}
                            />
                            {selectedColor === color.value && (
                                <div className='absolute top-0 left-0 right-0 flex items-center justify-center h-12 pointer-events-none'>
                                    <Check size={14} color="#ffffff" />
                                </div>
                            )}
                            <p className='text-xs text-center mt-1 text-gray-600'>{color.name}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
export default ColorPicker