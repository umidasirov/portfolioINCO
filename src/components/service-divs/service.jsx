import React, { useContext } from 'react'
import { MyContext } from "../context/context";
import './service.scss'
import { useNavigate } from 'react-router-dom';
const Service_divs = () => {
    const navigate = useNavigate()
    const { portfolioo } = useContext(MyContext);

    return (
        <div>
            <div className='service-divs'>
                <div className='service'>
                    <p id='Service'>Bizning Xizmatlar</p>
                    <p className='texts_service'>Muvaffaqiyatingizga yordam beradigan va katta qiymat yaratadigan turli xizmatlarimizni kashf eting.</p>
                </div>
                <div className='divs_service'>
                    {
                        portfolioo.map((item, index) => (
                            <div className='nmadur' key={index} onClick={()=>navigate(`/service/${item.slug}`)}>

                                <div className='card_icon'>
                                    <div>
                                        {item.icon}
                                    </div>
                                </div>

                                <p className='web'>{item.title}</p>
                                <p>{item.texts}</p>

                                <div className='box_shadow'></div>
                                <p id='korinmas'>
                                    Loyihalarni ko'rish
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                        <path fillRule="evenodd" d="M14 2.5a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0 0 1h4.793L2.146 13.146a.5.5 0 0 0 .708.708L13 3.707V8.5a.5.5 0 0 0 1 0z" />
                                    </svg>
                                </p>

                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Service_divs