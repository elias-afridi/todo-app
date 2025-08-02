import React from 'react'

const ToDo = ({id, title, description, status, mongoId, deletetodo, completetodo}) => {
  return (
    <>
    <tr className="bg-white border-b dark:border-gray-700 border-gray-200">
                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                    {id+1}
                </th>
                <td className={`px-6 py-4 ${status?"line-through":""}`}>
                    {title}
                </td>
                <td className={`px-6 py-4 ${status?"line-through":""}`}>
                    {description}
                </td>
                <td className="px-6 py-4">
                    {status?"Completed":"Pending"}
                </td>
                <td className="px-6 py-4 flex gap-1">
                    <button onClick={()=>deletetodo(mongoId)} className='bg-red-700 px-3 py-2 text-white'>Delete</button>
                    <button onClick={()=>completetodo(mongoId)} className={`bg-green-700 px-3 py-2 rounded- text-white ${status?"hidden":""}`}>Done</button>
                </td>
            </tr>
    </>
  )
}

export default ToDo