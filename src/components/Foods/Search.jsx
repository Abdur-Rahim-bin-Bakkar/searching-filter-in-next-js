'use client'
import { useParams, useSearchParams ,useRouter, usePathname} from 'next/navigation';
// import { useRouter } from 'next/router';
import React, { useState } from 'react';

const Search = () => {
    const [input, setInput] = useState('')
    const searchParams = useSearchParams()
    const params = new URLSearchParams(searchParams)
    const pathName = usePathname()
    const router = useRouter()

    const handelSearch = () => {
        if (input) {
            params.set('search', input)
        }
        else{
            params.delete('search')
        }
        router.push(`${pathName}?${params.toString()}`)
    }

    const handelDropDown = (e)=>{
        params.set('category',e.target.value  )
        router.push(`${pathName}?${params.toString()}`)
    }
    return (
        <div>
            <div className="flex gap-3 items-center mt-10">
                <input onChange={(e) => setInput(e.target.value)} type="text" className='input ' placeholder='Search your food' name="" id="" />
                <button onClick={handelSearch} className='btn'>Search</button>
            </div>
            <select onChange={handelDropDown} defaultValue={'food'} name="" id="" className='select mt-5'>
                <option value="select your foods">select your foods</option>
                <option value="dish">dish</option>
                <option value="burger">Burger</option>
                <option value="beverage">beverage</option>
                <option value="biriyani">biriyani</option>
            </select>

            
        </div>
    );
};

export default Search;