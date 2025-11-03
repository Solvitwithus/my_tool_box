
import Link from 'next/link'
import React from 'react'
import Hydration from '@/assets/ui/hydration'
function page() {


  const farleftContent = [
    {path:"https://nextjs.org/docs",name:"Next js Documentation"},
    {path:"https://hono.dev/docs/",name:"Hono"},
    {path:"https://medium.com/@salihbezai98/step-by-step-guide-to-adding-dark-mode-with-next-themes-in-next-js-and-tailwind-css-15db7876f071",name:"Next Themes"},
    {path:"https://www.prisma.io/docs/guides/nextjs",name:"Prisma"},
  ]

    const rightContent = [
      
    {path:"https://chatgpt.com/s/t_69008a2ef17081919ef62260c4073bbc",name:"Explained Usage of Hono"},
    {path:"https://chatgpt.com/s/t_69008ba49b1481919bb3a8b8063be916",name:"Reddit Core"},
    {path:"https://chatgpt.com/s/t_69008c0290408191886fb174838c7c8a",name:"Reddit vs Redis"},
    {path:"https://chatgpt.com/s/t_69008cf799bc819181d38eeb291c6af7",name:"Redis rate limiter"},
    {path:"https://chatgpt.com/s/t_69008d516dec8191a10adf7ea9adb77c",name:"Next js SSR"},
    
   
  ]
  return (
    <div className='text-white font-bold text-xl p-3'>
        <p className='text-green-700'>Welcome to Next.js <span className='text-red-500'>Cheat-Sheet</span></p>

<div className='flex flex-wrap gap-3'> 
        <div className='flex flex-col gap-1 ml-2'>

          {
            farleftContent.map((val,idx)=>(<Link key={idx} href={val.path}  className=' text-[1rem]' target='new' title='click to go to official site!'>
              <span className='text-white/50'>{val.name}</span>
            </Link>))
          }
         
        </div>



        <div className='flex flex-col gap-1 ml-2 '>
            
           {
            rightContent.map((val,idx)=>(
            <Link key={idx} href={val.path}  className='text-white/50 text-[1rem]' target='new' title='click to go to official site!'>
              <span className='text-white/60'>{val.name}</span>
            </Link>))
          }
        </div>
</div>


<div>
 <Hydration/>
</div>

    </div>
  )
}

export default page