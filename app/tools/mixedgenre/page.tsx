import Link from 'next/link'
import React from 'react'
import Mixedgenrepopup from '@/assets/ui/mixedgenrepopup'
function page() {

      const farleftContent = [
    {path:"https://blog.williamachuchi.com/the-developers-guide-to-caching-why-we-cache-and-how-it-really-works-2fadfc819aff",name:"Caching explained"},
    {path:"https://ui.shadcn.com/docs/installation",name:"shadcn UI"},
    {path:"https://magicui.design/docs/components",name:"Magic ui"},
    {path:"https://chatgpt.com/s/t_6901fe7f70f88191ab01f115e9bb5f6c",name:"AI Secret Language"},
  ]
  return (
   <div className='text-white font-bold text-xl p-3'>
        <p className='text-green-700'>General <span className='text-red-500'>Panel</span></p>

<div className='flex flex-wrap gap-3'> 
        <div className='flex flex-col gap-1 ml-2'>

          {
            farleftContent.map((val,idx)=>(<Link key={idx} href={val.path}  className=' text-[1rem]' target='new' title='click to go to official site!'>
              <span className='text-white/50'>{val.name}</span>
            </Link>))
          }
         
        </div>



        
</div>


<div>
    <Mixedgenrepopup/>
</div>

    </div>
  )
}

export default page