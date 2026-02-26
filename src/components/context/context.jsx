import React, { Children, createContext, useState } from "react";
import odam_rasmi from '../imgs/Overlay.png'


export const MyContext = createContext();

export const MyProvider = ({ children }) => {
    const portfolioo = [
        {
            id: 1,
            slug: 'veb-dasturlash',
            title: 'Veb Dasturlash',
            texts: "Korporativ saytlardan tortib veb-ilovalargacha yuqori sifatli veb-saytlar yaratamiz",
            icon: (
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                    <path d="M7 8h10M7 11h7" />
                </svg>
            )
        },
        {
            id: 2,
            slug: 'telegram-bot',
            title: 'Telegram Bot',
            texts: "Biznes jarayonlarini avtomatlashtiradigan aqlli Telegram botlarini ishlab chiqamiz",
            icon: (
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 3L3 10.5l7 1.5" />
                    <path d="M10 12l11-9-4 14-7-5z" />
                    <path d="M10 12v7l3-3" />
                </svg>
            )
        },
        {
            id: 3,
            slug: 'desktop-ilova',
            title: 'Desktop Ilova',
            texts: "Har qanday murakkablikdagi desktop ilovalarini ishlab chiqish va texnik qo'llab-quvvatlash",
            icon: (
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="14" rx="2" />
                    <path d="M8 20h8M12 18v2" />
                    <circle cx="12" cy="11" r="3" />
                    <path d="M9.5 8.5l-2-2M14.5 8.5l2-2M9.5 13.5l-2 2M14.5 13.5l2 2" />
                </svg>
            )
        },
        {
            id: 4,
            slug: 'mobil-ilovalar',
            title: 'Mobil Ilovalar',
            texts: "Har qanday murakkablikdagi mobil ilovalarni ishlab chiqish va texnik qo'llab-quvvatlash",
            icon: (
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="7" y="2" width="10" height="20" rx="3" />
                    <circle cx="12" cy="17" r="1" fill="white" />
                    <path d="M10 5h4" />
                    <path d="M9 9l-1.5 1.5L9 12M15 9l1.5 1.5L15 12M11 14l2-5" />
                </svg>
            )
        },
        {
            id: 5,
            slug: 'crm-tizimlar',
            title: 'CRM Tizimlar',
            texts: "Biznes jarayonlarini avtomatlashtirish va qog'oz ishlarini 100% kamaytiruvchi elektron boshqaruv tizimlari",
            icon: (
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                    <path d="M6 8h4v5H6zM14 8h4v2h-4zM14 13h4v.5" />
                    <path d="M8 10h2" />
                </svg>
            )
        },
        {
            id: 6,
            slug: 'kiberxavfsizlik',
            title: 'Kiberxavfsizlik',
            texts: "Tarmoqlar, qurilmalar, kod va ma'lumotlardagi zaifliklarni topish va bartaraf etish",
            icon: (
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L4 6v6c0 5 3.5 9.74 8 11 4.5-1.26 8-6 8-11V6l-8-4z" />
                    <rect x="9" y="10" width="6" height="5" rx="1" />
                    <path d="M12 10V8a2 2 0 0 0-4 0v2" />
                    <circle cx="12" cy="12.5" r=".5" fill="white" />
                </svg>
            )
        },
    ]
    const studetns_speak = [
        {
            id: 1,
            title: "We develop websites with the high quality, from corporate websites to web applications",
            ismi: "Sarah Johnson",
            nomi: "CEO - Apple INC",
            rasmi: odam_rasmi  // Ob'ekt emas, to'g'ri qiymat berildi
        },
        {
            id: 2,
            title: "We develop websites with the high quality, from corporate websites to web applications",
            ismi: "Sarah Johnson",
            nomi: "CEO - Apple INC",
            rasmi: odam_rasmi  // Ob'ekt emas, to'g'ri qiymat berildi
        },
        {
            id: 3,
            title: "We develop websites with the high quality, from corporate websites to web applications",
            ismi: "Sarah Johnson",
            nomi: "CEO - Apple INC",
            rasmi: odam_rasmi  // Ob'ekt emas, to'g'ri qiymat berildi
        },
        {
            id: 3,
            title: "We develop websites with the high quality, from corporate websites to web applications",
            ismi: "Sarah Johnson",
            nomi: "CEO - Apple INC",
            rasmi: odam_rasmi  // Ob'ekt emas, to'g'ri qiymat berildi
        },
        {
            id: 3,
            title: "We develop websites with the high quality, from corporate websites to web applications",
            ismi: "Sarah Johnson",
            nomi: "CEO - Apple INC",
            rasmi: odam_rasmi  // Ob'ekt emas, to'g'ri qiymat berildi
        }
    ]
    const footer1 = [
        {
            title: "Empowering creativity through seamless digital solutions."
        }
    ]
    return (
        <MyContext.Provider value={{ portfolioo, studetns_speak, footer1 }}>
            {children}
        </MyContext.Provider>

    );
};