"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

/**
 * RightSidebar (fixed)
 * - thumbnails now use next/image with `fill` and parent is `relative`
 * - ensures cover cropping and no blank space
 */
export default function RightSidebar({ articles = [], currentId = null, limit = 5 }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const pool = Array.isArray(articles) ? articles.filter(a => String(a.id) !== String(currentId)) : [];

    function shuffle(arr) {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    const shuffled = shuffle(pool);
    setItems(shuffled.slice(0, limit));
  }, [articles, currentId, limit]);

  if (!items.length) {
    return (
      <aside className="w-full">
        <div className="bg-white p-4 rounded-md shadow-sm text-sm text-gray-600">No recent news</div>
      </aside>
    );
  }

  return (
    <aside className="w-full">
      <div className="bg-white p-4 rounded-md shadow-sm">
        <h3 className="font-semibold text-lg mb-3">Latest</h3>

        <ul className="space-y-3">
          {items.map((a) => (
            <li key={a.id} className="flex gap-3 items-start">
              <Link href={`/news/${a.id}`} className="block shrink-0">
                {/* wrapper is relative and has explicit size */}
                <div className="relative w-20 h-14 rounded overflow-hidden bg-gray-100">
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    style={{ objectFit: "cover" }}
                    // optional placeholder behaviour:
                    // placeholder="blur" blurDataURL="/placeholder.png"
                  />
                </div>
              </Link>

              <div className="flex-1 min-w-0">
                <Link href={`/news/${a.id}`} className="block">
                  <p className="text-sm font-medium text-gray-800 hover:underline line-clamp-2">
                    {a.title}
                  </p>
                </Link>
                {a.description && (
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {a.description}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}



// "use client";

// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";

// /**
//  * RightSidebar
//  * Props:
//  * - articles: array of article objects
//  * - currentId: id of current article
//  * - limit: how many to show
//  *
//  * Client component so it reshuffles on navigation (useEffect runs on mount/update).
//  */
// export default function RightSidebar({ articles = [], currentId = null, limit = 5 }) {
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     // filter out current article
//     const pool = Array.isArray(articles) ? articles.filter(a => String(a.id) !== String(currentId)) : [];

//     // Fisher-Yates shuffle
//     function shuffle(arr) {
//       const copy = arr.slice();
//       for (let i = copy.length - 1; i > 0; i--) {
//         const j = Math.floor(Math.random() * (i + 1));
//         [copy[i], copy[j]] = [copy[j], copy[i]];
//       }
//       return copy;
//     }

//     const shuffled = shuffle(pool);
//     setItems(shuffled.slice(0, limit));
//   }, [articles, currentId, limit]);

//   if (!items.length) {
//     return (
//       <aside className="w-full">
//         <div className="bg-white p-4 rounded-md shadow-sm text-sm text-gray-600">No recent news</div>
//       </aside>
//     );
//   }

//   return (
//     <aside className="w-full">
//       <div className="bg-white p-4 rounded-md shadow-sm">
//         <h3 className="font-semibold text-lg mb-3">Latest</h3>

//         <ul className="space-y-3">
//           {items.map((a) => (
//             <li key={a.id} className="flex gap-3 items-start">
//               <Link href={`/news/${a.id}`} className="block shrink-0">
//                 <div className="relative w-20 h-14 rounded overflow-hidden bg-gray-100">
//                   {/* use next/image for nice optimization; if remote hosts not allowed, use <img> */}
//                   <Image
//                     src={a.image}
//                     alt={a.title}
//                     width={160}
//                     height={112}
//                     style={{ objectFit: "cover" }}
//                     sizes="160px"
//                   />
//                 </div>
//               </Link>

//               <div className="flex-1 min-w-0">
//                 <Link href={`/news/${a.id}`} className="block">
//                   <p className="text-sm font-medium text-gray-800 hover:underline line-clamp-2">
//                     {a.title}
//                   </p>
//                 </Link>
//                 {a.description && (
//                   <p className="text-xs text-gray-500 mt-1 line-clamp-2">
//                     {a.description}
//                   </p>
//                 )}
//               </div>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </aside>
//   );
// }
