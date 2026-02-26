import React, { useContext, useState } from 'react';
import './footer.scss';
import bg_img from '../imgs/digital-art-galaxy 1 (2).png';
import { MyContext } from "../context/context";
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
    const location = useLocation();
    const { footer1 } = useContext(MyContext);
    const [email, setEmail] = useState("");
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState(null);
    
    // Telegram Bot Token (Xavfsizlik uchun buni .env faylda saqlash tavsiya etiladi)
    const nekot = "8339894167:AAEmWVWO0aR0yi_3lKOEw7yJrMPvbJrHNHg";

    const showStatus = (type, text) => {
        setStatus({ type, text });
        setTimeout(() => setStatus(null), 4000);
    };

    const handleNameChange = (e) => {
        const val = e.target.value;
        // Faqat harflar va bo'shliqlarga ruxsat berish
        if (/^[a-zA-ZÀ-ÿа-яА-ЯёЁ\s]*$/.test(val)) {
            setName(val);
        }
    };

    const isValidEmail = (val) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    };

    const handleSendEmail = async () => {
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();

        if (!trimmedName) {
            showStatus('validation', 'Iltimos, ismingizni yozing');
            return;
        }

        if (trimmedName.split(' ').filter(Boolean).length < 2) {
            showStatus('validation', 'Ism va familiyangizni to\'liq kiriting');
            return;
        }

        if (!trimmedEmail) {
            showStatus('validation', 'Email manzilingizni kiriting');
            return;
        }

        if (!isValidEmail(trimmedEmail)) {
            showStatus('validation', 'Emailni to\'g\'ri ko\'rinishda kiriting (masalan: misol@mail.com)');
            return;
        }

        const text = `🚀 **Yangi xabar!**\n\n👤 **Ism:** ${trimmedName}\n📧 **Email:** ${trimmedEmail}\n💬 **Xabar:** ${message}`;
        
        try {
            const response = await fetch(`https://api.telegram.org/bot${nekot}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: '-1003634767857',
                    text: text,
                    parse_mode: 'Markdown'
                })
            });

            if (response.ok) {
                showStatus('success', "Xabaringiz muvaffaqiyatli jo'natildi!");
                setEmail('');
                setMessage('');
                setName('');
            } else {
                showStatus('error', 'Xatolik yuz berdi. Birozdan so\'ng qayta urinib ko\'ring.');
            }
        } catch (error) {
            showStatus('error', 'Xatolik: ' + error.message);
        }
    };

    const isServicePage = location.pathname.includes('service');

    return (
        <footer className={`footer-container ${isServicePage ? "a" : ''}`}>
            <img id='bg-overlay' src={bg_img} alt="background" />

            {!isServicePage && (
                <section className='footer-hero'>
                    <div className='hero-left'>
                        <h1>Nimani <br /> kutyapsiz?</h1>
                    </div>

                    <div className='hero-right'>
                        <p>Nega kutyapsiz? Bugunoq loyihalaringizga kirishing va ijodingizni namoyon qiling! Boshlash uchun eng qulay vaqt — hozir.</p>
                        <form className='footer-form' onSubmit={(e) => e.preventDefault()}>
                            <div className='input-group'>
                                <input
                                    type="text"
                                    placeholder='Ism va Familiya'
                                    value={name}
                                    onChange={handleNameChange}
                                />
                                <input
                                    type="email"
                                    placeholder='Email'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            <textarea
                                placeholder='Sizning xabaringiz...'
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            />
                            <button type='button' onClick={handleSendEmail}>Jo'natish ➜</button>

                            {status && (
                                <div className={`form-status form-status--${status.type}`} style={{ marginTop: '10px' }}>
                                    {status.type === 'success' && <div className='success'>{status.text}</div>}
                                    {status.type === 'error' && <div className='error'>{status.text}</div>}
                                    {status.type === 'validation' && <div className='validation'>{status.text}</div>}
                                </div>
                            )}
                        </form>
                    </div>
                </section>
            )}

            <div className='footer-main-content'>
                <div className='grid-col brand-col'>
                    <Link to='/' className='logo'>
                        <h1><span>in</span>finite</h1>
                    </Link>
                    {footer1.map((item, index) => (
                        <p key={index} className='brand-desc'>{item.title}</p>
                    ))}
                    <div className='social-icons-row'>
                        <a href="#" className='social-icon-circle'><i className="fab fa-facebook-f"></i></a>
                        <a href="#" className='social-icon-circle'><i className="fab fa-twitter"></i></a>
                        <a href="#" className='social-icon-circle'><i className="fab fa-instagram"></i></a>
                        <a href="#" className='social-icon-circle'><i className="fab fa-linkedin-in"></i></a>
                    </div>
                </div>

                <div className='grid-col'>
                    <h3>KOMPANIYA</h3>
                    <Link to=''>Infinite nima?</Link>
                    <Link to=''>Yuklab olish</Link>
                    <Link to=''>Narxlar</Link>
                </div>

                <div className='grid-col'>
                    <h3>MANZIL</h3>
                    <p className='address-text'>
                        767 5-ko'cha, 21-qavat,<br />
                        Andijon, O'zbekiston
                    </p>
                    <p className='address-email'>info@infinite.com</p>
                </div>

                <div className='grid-col'>
                    <h3>SIYOSATIMIZ</h3>
                    <Link to=''>Maxfiylik siyosati</Link>
                    <Link to=''>Xizmat ko'rsatish shartlari</Link>
                    <Link to=''>To'lovni qaytarish siyosati</Link>
                </div>
            </div>

            <div className='footer-bottom'>
                <hr />
                <div className='bottom-flex'>
                    <p>Copyright &copy; infinite2026. Barcha huquqlar himoyalangan.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;