import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Newscard from './NewsCard'
import { articles } from "../data/articles";
import EntertainmentSection from './EntertainmentSection';
import OtherCategorySection from './OtherCategorySection';

const Hero = ({ articlesList } ) => {
  return (
    <div className="w-full">
      {/* Responsive container with banner image */}
        <div className="relative w-full h-[250px] sm:h-[280px] md:h-[380px] lg:h-[500px]">
            <Image
            src="https://images.pexels.com/photos/4570693/pexels-photo-4570693.jpeg"
            alt="Latest News"
            fill
            className="object-fill lg:px-55"
            sizes="100vw"
            />
        </div>



        {/* Latest News/artical Section with their heading and component */}


        <div className="w-full mt-8 px-3 lg:px-55 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1">
            <h2 className="text-4xl sm:text-3xl lg:text-5xl font-bold">
                Today's Top News
            </h2>
            <p className="text-blue-500 font-medium text-md sm:text-base">
                <Link href="/">View More</Link>
            </p>
        </div>

        <div className='w-full lg:px-55 mt-5'>
            <Newscard items={articlesList} />
        </div>

        <hr  className='opacity-10'/>


        {/* Entertainment Section with their heading and component */}

        <div className="w-full mt-5 px-3 lg:px-55 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1">
            <h2 className="text-4xl sm:text-3xl lg:text-5xl font-bold">
                Entertainment News
            </h2>
            <p className="text-blue-500 font-medium text-md sm:text-base">
                <Link href="/">View More</Link>
            </p>
        </div>

        <div className='w-full lg:px-55 mt-2'>
            <EntertainmentSection />
        </div>


        <hr  className='opacity-10'/>


        {/* Other's Category Section with their heading and component */}

        <div className="w-full mt-5 px-3 lg:px-55 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1">
            <h2 className="text-4xl sm:text-3xl lg:text-5xl font-bold">
                Other's Category
            </h2>
            <p className="text-blue-500 font-medium text-md sm:text-base">
                <Link href="/">View More</Link>
            </p>
        </div>

        <div className='w-full lg:px-55 mt-2'>
           <OtherCategorySection />
        </div>
    </div>
  )
}

export default Hero

export async function getStaticProps() {
  // In real app: fetch from API here.
  // We just import the local dataset for demo.
  const articlesList = articles.slice(0, 4); // show 4 big cards on homepage
  return {
    props: { articlesList },
    revalidate: 60
  };
}