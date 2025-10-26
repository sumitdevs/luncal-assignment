import { useState, useEffect, useRef} from 'react'
import { SlidingTabBar } from './SlidingTabBar'
import { allTabs } from './data/tabList.js'
import './styles/global.css'
import { Plus,ArrowLeft,ArrowRight } from 'lucide-react';
import { imageData } from './data/images.js';


function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [images,setImages] = useState([...imageData]);
  const [tabActiveIndex,setTabActiveIndex] = useState(0);
  const [tabUnderLineWidth,setTabUnderLineWidth] = useState(0);
  const [tabUnderLineHeight,setTabUnderLineHeight] = useState(0);
  const [tabUnderLineLeft,setTabUnderlineLeft] = useState(0);
  const tabRef = useRef([]);
  useEffect(()=>{
    const handleCurrentTab = ()=>{
      const currentTab = tabRef.current[tabActiveIndex];
      if(currentTab){
        setTabUnderlineLeft(currentTab.offsetLeft);
        setTabUnderLineWidth(currentTab.clientWidth);
        setTabUnderLineHeight(currentTab.clientHeight);
      }     
      window.addEventListener('resize', handleCurrentTab);
      return window.removeEventListener('resize', handleCurrentTab);
    }

    handleCurrentTab();

  },[tabActiveIndex]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    
    files.forEach((file) => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const newImage = {
            id: Date.now() + Math.random(),
            url: event.target.result
          };
          setImages((prev) => [...prev, newImage]);
        };
        reader.readAsDataURL(file);
      }
    });
    
    e.target.value = '';
  };

  const itemsPerPage = 3;
  const maxIndex = Math.max(0, images.length - itemsPerPage);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
    console.log(currentIndex);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
    console.log(currentIndex);
  };


  return (
      <div className=' mx-20 h-full flex items-center '>
        <section id="left" className='flex-1 '>
        </section>
        <section id="right" className='flex-1'>
          <div id='widget-wrapper' className='flex flex-col gap-y-5'>

            <div id="widget1" className='bg-primary shadow-[5.67px_5.67px_3.78px_0_#00000040] relative rounded-2xl py-6 max-w-3xl'>
              <div id="tab" className='px-15'>
                <div id="tab-btn" className='bg-secondary-600 text-secondary-200 rounded-3xl relative flex z-10'>
                  <span className='bg-secondary-500 top-1/2 -translate-y-1/2 absolute rounded-2xl -z-1 shadow-[0px_10px_30px_16px_#00000090] transition-all ease-in-out duration-300' style={{left:`${tabUnderLineLeft}px`,width: `${tabUnderLineWidth}px`,height: `${tabUnderLineHeight}px`}}></span>
                  {allTabs.map((btn,idx) => { 
                    const isActive = tabActiveIndex === idx;
                    return(
                      <button
                      key={btn.id} 
                      ref={(el) => (tabRef.current[idx] = el)}
                      className={
                        isActive ? 'tab-btn cursor-pointer overflow-hidden relative text-accent': 'group tab-btn overflow-hidden relative cursor-pointer '
                      }
                      onClick={()=>setTabActiveIndex(idx)}
                      >
                        <span className='relative  z-20'>{btn.name}</span>
                        <span className='tab-btn-fill rounded-2xl '></span>
                      </button> 
                    )
                    
                  })}
                  
                </div>
              </div>
              {
                tabActiveIndex === 0 && (
                  <div className='content px-15 h-40 overflow-y-auto mx-3 mt-10 text-secondary-300 font-normal text-xl'>
                    <p>My name is Sumit Kumar, and I’m currently pursuing my Master of Computer Applications (MCA) at Sir M. Visvesvaraya Institute of Technology, Bangalore (expected graduation 2026). I have a strong interest in web development, particularly in frontend and full-stack development using the MERN stack.</p>
                    <p>I’m a quick learner, open to feedback, and always eager to grow. I’m looking for an opportunity where I can apply my technical skills, learn from experienced developers, and contribute to building real-world solutions</p>
                  </div>
                )
              }

              {
                tabActiveIndex === 1 && (
                  <div className='content px-15 h-40 overflow-y-auto mx-3 mt-10 text-secondary-300 font-normal text-xl'>
                    <p>I’ve worked as a Full Stack Developer Intern at GIR Technologies Pvt. Ltd., where I built a complete Learning Management System (LMS) using React.js, Zustand, and React Query to manage complex states and improve performance.</p>
                    <p>I’ve also built projects like FinTrackr, a personal finance tracker with data visualization, and a Manage landing page from Frontend Mentor.</p>
                    <p>I’m confident in JavaScript, React.js, Node.js, and MongoDB, and I’m always eager to learn new tools and frameworks.</p>
                  </div>
                )
              }

              {
                tabActiveIndex === 2 && (
                  <div className='content px-15 h-40 overflow-y-auto mx-3 mt-10 text-secondary-300 font-normal text-xl'>
                    <p>Passionate and detail-oriented Frontend Developer with hands-on experience in React.js, Node.js, JavaScript, HTML, CSS, and Tailwind CSS. Developed and deployed real-world projects like a full-featured Learning Management System (LMS) during my internship at GIR Technologies Pvt. Ltd.</p>
                    <p>along with FinTrackr, a personal finance tracker, and a Manage landing page challenge from Frontend Mentor.</p>
                    <p>I’m eager to learn, adapt, and contribute to innovative development teams with a humble and growth-focused mindset.</p>
                  </div>
                )
              }
              
              <div className='absolute top-1/2 left-3'>
                <img src="./icons/icon1.svg" alt="" />
              </div>
              <div className='absolute top-5 left-3'>
                <img src="./icons/icon2.svg" alt="" />
              </div>
            </div>

            <div id="divier" className='h-1.5 rounded-full divider shadow-[0_4px_4px_0_#00000033]  w-[80%] mx-auto '></div>

            <div id="widget2" className='bg-primary max-w-3xl shadow-[5.67px_5.67px_3.78px_0_#00000040] relative px-15 py-6 rounded-2xl'>
              <div id="tab" className='flex items-center justify-between'>
                <div>
                  <span className='px-10 font-secondary py-4 shadow-[inset_0_4px_10px_2px_#00000020] bg-secondary-600 text-accent text-xl font-medium rounded-[20px]'>Gallery</span>
                </div>
                <div className='flex font-secondary items-center justify-center gap-x-10 '>
                  <label className='flex items-center transition-all ease-in-out duration-300  shadow-[0px_-1px_10px_4px_#5D6268,4px_5px_12px_5px_#101205] justify-center text-[#ffffff90] hover:text-[#ffffff] bg-[#40464C] gap-x-1 px-6 py-3 font-medium rounded-full cursor-pointer'>
                    <Plus className='w-4 h-4'/>
                    ADD IMAGE
                    <input  onChange={handleImageUpload} type="file" multiple accept='image/*'  className='hidden' />
                  </label>
                  <div className='flex gap-4'>
                    <button onClick={handlePrev} disabled={currentIndex === 0} className='rounded-full shadow-[-5px_-3px_30px_-10px_#96BEE7,4px_5px_30px_5px_#101205]  transition-all ease-in-out duration-300 btn-bg text-secondary-100 btn-control cursor-pointer disabled:cursor-not-allowed  w-11 h-11 items-center justify-center flex'>
                      <ArrowLeft/>
                    </button>
                    <button onClick={handleNext} disabled={currentIndex>=maxIndex} className='rounded-full shadow-[-5px_-3px_30px_-10px_#96BEE7,4px_5px_30px_5px_#101205]  transition-all ease-in-out duration-300 btn-bg text-secondary-100 cursor-pointer disabled:cursor-not-allowed  w-11 h-11 items-center justify-center flex'>
                      <ArrowRight/>
                    </button>
                  </div>
                </div>
              </div>
              <div id="slide" className='overflow-hidden mt-10 '>
                <div id="slide-wrapper" className=" px-4 py-3 flex w-full transition-all ease-in-out duration-300 gap-5.5" style={{transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,}}>
                  {
                    images.map((image)=>{
                      return (
                        <div className=" relative shrink-0 w-48 h-45  rounded-3xl overflow-hidden grayscale-100 transform hover:scale-110 hover:-rotate-1 hover:grayscale-0 transition-all duration-300">
                          <img className="w-full h-full object-cover " src={image.url} alt="img1" />
                        </div>
                      )
                    })
                  }
                </div>
              </div>
              <div className='absolute top-1/2 left-3'> 
                <img src="./icons/icon1.svg" alt="" />
              </div>
              <div className='absolute top-5 left-3'>
                <img src="./icons/icon2.svg" alt="" />
              </div>
            </div>

            <div id="divier" className='h-1.5 rounded-full divider shadow-[0_4px_4px_0_#00000033] w-[80%] mx-auto '></div>

          </div>
        </section>
      </div>
  )
}

export default App
