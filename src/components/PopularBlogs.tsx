
import { MessageCircle, ThumbsUp } from 'lucide-react'
import React from 'react'

const PopularBlogs = () => {

    const blogs = [
        {
            title: "My amazing blog title",
            author: "jorden",
            likes: 678,
            comments: 43,
        },

          {
            title: "My amazing blog title 2",
            author: "lovey",
            likes: 898,
            comments: 83,
        },

          {
            title: "My amazing blog title 3",
            author: "ashu",
            likes: 988,
            comments: 67,
        },

          {
            title: "My amazing blog title 4",
            author: "jass",
            likes: 783,
            comments: 93,
        },
    ]
  return (
    <div className='bg-white p-5 w-[20rem] mt-4 border border-gray-300 ml-5 rounded'>
        <h2 className='text-xl font-bold mb-5'> Popular Blogs</h2>

        <ul>
            {blogs.map((blog, index)=> (
                <li key={index} className='mb-4'>
                    <div className='flex justify-between items-center'>
                        <span className='font-bold mb-2 '>{blog.title}</span>
                    </div>

                    <span className='text-gray-600'>Published by {blog.author}</span>

                    <div className='flex items-center mt-2'>
                        <MessageCircle size={16}/>
                        <span className='text-gray-500 mr-5 ml-1'> {blog.likes}</span>
                        <ThumbsUp size={16} />

                        <span className='text-gray-500 mr-2 ml-2 '>{blog.comments}</span>

                    </div>
                </li>
            ))}
        </ul>

    </div>
  )
}

export default PopularBlogs