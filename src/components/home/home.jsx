  import React, { useRef, useContext, useEffect, useState } from 'react'
  import { Link } from 'react-router-dom'
  import './home.scss'
  import Orqa_fon from '../imgs/digital-art-galaxy 2.png'
  import infinte from '../imgs/Group 1.png'
  import yer from '../imgs/yer.png'
  import bg from '../imgs/Background.png'
  import divs1 from '../imgs/675e50f5c15c6d2e3ebb3296_Icon%201%20(1).svg.png'
  import divs2 from '../imgs/675e517f96f989910d7e4d89_Icon%203%20(1).svg.png'
  import divs3 from '../imgs/675e517fcc75dbb01ae5174f_Icon%204%20(1).svg.png'
  import divs4 from '../imgs/675e517f18b6896f7fbbfee1_Icon%202.svg.png'
  import homiy1 from '../imgs/kasb.png'
  import homiy2 from '../imgs/digi.png'
  import homiy3 from '../imgs/fondi.png'
  import homiy4 from '../imgs/maktab.svg'
  import homiy5 from '../imgs/qizlar.png'
  import img_2 from '../imgs/digital-art-galaxy 1 (2).png'
  import yer2 from '../imgs/Frame 3 (3).png'
  import { MyContext } from "../context/context"
  import Service_divs from '../service-divs/service'
  // import group from '../imgs/Group 1.png'
  import opa from '../imgs/411734746_073ef7d7-abb6-4b06-bdb8-6e3cdb16cea4 1.png'
  import Myrobo from '../imgs/myrob.jpg'
  import Edumark from '../imgs/edumark.jpg'
  import Zamin from '../imgs/zamin.jpg'
  import group from '../imgs/qizlarRA.jpg'

  import { Swiper, SwiperSlide } from 'swiper/react'
  import 'swiper/css'
  import 'swiper/css/pagination'
  import 'swiper/css/navigation'
  import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules'

  const ArrowSVG = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  )

  const Home = () => {
    const { portfolioo, studetns_speak } = useContext(MyContext)

    const yerRef = useRef(null)
    const infiniteRef = useRef(null)

          const portfolioData = [
          {
            name:'Zamin edu',
            type:'platforma',
            slug:'zaminedu',
            img:group
          },
                {
            name:'Zamin edu',
            type:'platforma',
            slug:'zaminedu',
            img:group
          },
                {
            name:'Zamin edu',
            type:'platforma',
            slug:'zaminedu',
            img:group
          },
          {
            name:'Zamin edu',
            type:'platforma',
            slug:'zaminedu',
            img:group
          },
                {
            name:'Zamin edu',
            type:'platforma',
            slug:'zaminedu',
            img:group
          },
                {
            name:'Zamin edu',
            type:'platforma',
            slug:'zaminedu',
            img:group
          },
          {
            name:'Zamin edu',
            type:'platforma',
            slug:'zaminedu',
            img:group
          },
                {
            name:'Zamin edu',
            type:'platforma',
            slug:'zaminedu',
            img:group
          },
                {
            name:'Zamin edu',
            type:'platforma',
            slug:'zaminedu',
            img:group
          },
                {
            name:'Zamin edu',
            type:'platforma',
            slug:'zaminedu',
            img:group
          }
        ]


    useEffect(() => {
      const el = yerRef.current
      if (!el) return

      let raf = 0

      const update = () => {
        const y = window.scrollY || 0
        const speed = 0.3
        const maxMove = 350
        const move = Math.min(maxMove, y * speed)
        el.style.setProperty('--yerParallax', `${-move}px`)
      }

      const onScroll = () => {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(update)
      }

      window.addEventListener('scroll', onScroll, { passive: true })
      update()

      return () => {
        window.removeEventListener('scroll', onScroll)
        cancelAnimationFrame(raf)
      }
    }, [])

    useEffect(() => {
      const el = infiniteRef.current
      if (!el) return

      let raf = 0

      const update = () => {
        const y = window.scrollY || 0
        const move = y * 0.3
        el.style.setProperty('--infiniteParallax', `${move}px`)
      }

      const onScroll = () => {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(update)
      }

      window.addEventListener('scroll', onScroll, { passive: true })
      update()

      return () => {
        window.removeEventListener('scroll', onScroll)
        cancelAnimationFrame(raf)
      }
    }, [])

    useEffect(() => {
      document.body.classList.add('no-scroll')
      const timeoutId = setTimeout(() => {
        document.body.classList.remove('no-scroll')
      }, 5000)
      return () => clearTimeout(timeoutId)
    }, [])

    const [showModal, setShowModal] = useState(false)

    return (
      <div>
        <div className='container'>
          <div className='orqa_fon'>
            <img id='for_img' src={Orqa_fon} alt="" />
            <img id='infinte' ref={infiniteRef} src={infinte} alt="Brend logosi" />
            <img id='yer' ref={yerRef} src={yer} alt="" />
          </div>
        </div>

        <div className='container2'>
          <div className='texts'>
            <h3>Biznesingiz uchun eng yaxshi<br /> raqamli yechim</h3>
            <p>Biznesingizga moslashtirilgan mukammal raqamli yechimni kashf eting —<br /> samaradorlikni oshiring va o'sishni tezlashtiring.</p>

            <div className='buttons_call'>
              <Link to=''>Portfolio
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M14 2.5a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0 0 1h4.793L2.146 13.146a.5.5 0 0 0 .708.708L13 3.707V8.5a.5.5 0 0 0 1 0z" />
                </svg>
              </Link>
              <button id='call' onClick={() => setShowModal(true)}>
                Bog'lanish
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.6 17.6 0 0 0 4.168 6.608 17.6 17.6 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.68.68 0 0 0-.58-.122l-2.19.547a1.75 1.75 0 0 1-1.657-.459L5.482 8.062a1.75 1.75 0 0 1-.46-1.657l.548-2.19a.68.68 0 0 0-.122-.58zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877zM11 .5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-1 0V1.707l-4.146 4.147a.5.5 0 0 1-.708-.708L14.293 1H11.5a.5.5 0 0 1-.5-.5" />
                </svg>
              </button>
            </div>
          </div>

          <div className='container3'>

            <div className='imgs'>
              <img src={Orqa_fon} alt="" className="bg" />
                <Swiper
                  modules={[Autoplay, EffectCoverflow]}
                  effect="coverflow"
                  coverflowEffect={{ rotate: 40, stretch: 0, depth: 100, modifier: 1 }}
                  autoplay={{ delay: 2500, disableOnInteraction: false }}
                  speed={0}
                  loop={true}
                >
                <SwiperSlide><img src={bg} alt="Slide 1" /></SwiperSlide>
                <SwiperSlide><img src={bg} alt="Slide 2" /></SwiperSlide>
                <SwiperSlide><img src={Edumark} alt="Slide 3" /></SwiperSlide>
              </Swiper>
            </div>

            {/* ── TEXTS ── */}
            <div className='texts3'>
              <p id='many_texts'>
                Biz nafaqat dastur yaratamiz —{' '}
                biz biznesingizni transformatsiya qilamiz.
              </p>
              <p>
                Avtomatlashtirilgan tizimlar, xavfsiz infratuzilma va aqlli
                algoritmlar yordamida maksimal natijaga erishamiz.
              </p>

              <div className='video_player'>

                <div className='many_divs'>
                  <div><img src={divs1} alt="" /><p>Ilg'or rahbarlik</p></div>
                  <div><img src={divs2} alt="" /><p>Mijozga yo'naltirilgan yondashuv</p></div>
                  <div><img src={divs3} alt="" /><p>Isbotlangan natijalar</p></div>
                  <div><img src={divs4} alt="" /><p>Zamonaviy texnologiyalar</p></div>
                </div>

                <div className='player'>
                  <svg width="150" height="150" viewBox="0 0 300 300">
                    <defs>
                      <path
                        id="circlePath"
                        d="M 150,150 m -100,0 a 100,100 0 1,1 200,0 a 100,100 0 1,1 -200,0"
                      />
                    </defs>
                    <g>
                      <text fill="white" fontSize="16" fontFamily="Arial" letterSpacing="3">
                        <textPath href="#circlePath" startOffset="0%">
                          SHOWREELNI KO'RING • SHOWREELNI KO'RING •
                        </textPath>
                      </text>
                      <animateTransform
                        attributeType="XML"
                        attributeName="transform"
                        type="rotate"
                        from="0 150 150"
                        to="360 150 150"
                        dur="10s"
                        repeatCount="indefinite"
                      />
                    </g>
                    <circle cx="150" cy="150" r="60" fill="black" />
                    <polygon points="140,130 180,150 140,170" fill="white" />
                  </svg>
                </div>

              </div>
            </div>

          </div>
        </div>
        <div className='container4'>
          <img id='bg_img4' src={img_2} alt="" />
          <div className='portfolio'>
            <p id='PORTFOLIO'>Portfolio</p>
            <p className='texts_portfolior'>Ijodkorlik va tajribamizni aks ettiruvchi loyihalarimiz bilan tanishing.</p>
          </div>
          <div className='imgs_portfolio'>
            {portfolioData.map((e)=>(
              <Link to=''>
            <div> 
                <img id='image_2' src={e.img} alt="Zamin loyihasi" />
                <div className='portfolio-label'>
                  <span>{e.name}</span><p>{e.type}<div className='arrow-icon'><ArrowSVG /></div></p>
                </div>
            </div>
              </Link>
            ))
            }
          </div>
        </div>

        <div className='container5'>
          <Service_divs />
          <img id='yer2' src={yer2} alt="" />
        </div>

        {/* <div className='homiylar'>
            <p>Hamkorlar &amp; homiylar</p>
            <div>
              <div><img src={homiy1} alt="" /></div>
              <div><img src={homiy2} alt="" /></div>
              <div><img src={homiy3} alt="" /></div>
              <div><img src={homiy4} alt="" /></div>
              <div><img src={homiy5} alt="" /></div>
            </div>
          </div> */}
      </div>
    )
  }

  export default Home