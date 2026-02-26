import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import './serviceContact.scss'
import bg from "../imgs/Section (1).png"
export const ServiceContact = () => {
    const { id } = useParams()

    const [form, setForm] = useState({
        name: '',
        phone: '+998',
        message: ''
    })
    const [sent, setSent] = useState(false)
    const [focused, setFocused] = useState(null)

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!form.name || !form.phone) return
        setSent(true)
    }

    return (
        <div className='serviceMessages'>

            <div className='bg_glow bg_glow--left' />
            <div className='bg_glow bg_glow--right' />
            <img src={bg} alt="" className="bg_grid" />

            <div className='contact_wrapper'>

                <div className='contact_info'>
                    <span className='contact_badge'>Xizmat #{id}</span>
                    <h1 className='contact_title'>
                        Loyiha<br />
                        <span>boshlaylik</span>
                    </h1>
                    <p className='contact_desc'>
                        Bizga murojaat qiling — g'oyangizni birgalikda
                        hayotga tatbiq etamiz. Javob 24 soat ichida.
                    </p>

                    <div className='contact_dots'>
                        <div className='dot'>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.5 16.92z"/>
                            </svg>
                            <span>Tez muloqot</span>
                        </div>
                        <div className='dot'>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                            </svg>
                            <span>Ma'lumotlar xavfsiz</span>
                        </div>
                        <div className='dot'>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"/>
                            </svg>
                            <span>Bepul konsultatsiya</span>
                        </div>
                    </div>
                </div>

                <div className='contact_form_wrap'>
                    {!sent ? (
                        <form className='contact_form' onSubmit={handleSubmit}>
                            <p className='form_label'>Murojaat yuborish</p>

                            <div className={`field ${focused === 'name' || form.name ? 'active' : ''}`}>
                                <label>Ismingiz</label>
                                <input
                                    type='text'
                                    name='name'
                                    value={form.name}
                                    onChange={handleChange}
                                    onFocus={() => setFocused('name')}
                                    onBlur={() => setFocused(null)}
                                    autoComplete='off'
                                />
                                <div className='field_line' />
                            </div>

                            <div className={`field ${focused === 'phone' || form.phone ? 'active' : ''}`}>
                                <label>Telefon raqam</label>
                                <input
                                    type='tel'
                                    name='phone'
                                    value={form.phone}
                                    onChange={handleChange}
                                    onFocus={() => setFocused('phone')}
                                    onBlur={() => setFocused(null)}
                                    autoComplete='off'
                                />
                                <div className='field_line' />
                            </div>

                            <div className={`field field--textarea ${focused === 'message' || form.message ? 'active' : ''}`}>
                                <label>Xabar (ixtiyoriy)</label>
                                <textarea
                                    name='message'
                                    value={form.message}
                                    onChange={handleChange}
                                    onFocus={() => setFocused('message')}
                                    onBlur={() => setFocused(null)}
                                    rows={4}
                                />
                                <div className='field_line' />
                            </div>

                            <button className='submit_btn' type='submit'>
                                <span>Yuborish</span>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14M12 5l7 7-7 7"/>
                                </svg>
                            </button>
                        </form>
                    ) : (
                        <div className='success_block'>
                            <div className='success_icon'>
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12"/>
                                </svg>
                            </div>
                            <h3>Murojaatingiz qabul qilindi!</h3>
                            <p>Tez orada siz bilan bog'lanamiz.</p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}