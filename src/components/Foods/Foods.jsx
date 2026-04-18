'use client';
import React, { useEffect, useState } from 'react';
import FoodCard from '../FoodCard/FoodCard';
const Foods = () => {
    const [foods, setFoods] = useState([])

    const [category, setCategory] = useState('')
    const [search, setSearch] = useState('')
    const [searching, setSearching] = useState('')

    const dataa = async () => {
        const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods?category=${category}&search=${search}`)
        const foodData = await res.json()
        setFoods(foodData.data)
    }

    // console.log(search)
    useEffect(() => {
        dataa()
    }, [search, category])


    const handelSearch = () => {
        setSearch(searching)
    }
    const handelFilter = (e) => {
        setCategory(e.target.value)
    }
    return (
        <div className='max-w-11/12 mx-auto'>

            <div className="flex gap-3 items-center mt-10">
                <input onChange={(e) => setSearching(e.target.value)} type="text" className='input ' placeholder='Search your food' name="" id="" />
                <button onClick={handelSearch} className='btn'>Search</button>
            </div>
            <select defaultValue={'food'} onChange={handelFilter} name="" id="" className='select mt-5'>
                <option value="select your foods">select your foods</option>
                <option value="dish">dish</option>
                <option value="burger">Burger</option>
                <option value="beverage">beverage</option>
                <option value="biriyani">biriyani</option>
            </select>



            <div className="grid md:grid-cols-3 gap-4 ">
                {
                    foods.map((food, i) => <FoodCard key={i} food={food} />)
                }
            </div>
        </div>
    );
};

export default Foods;