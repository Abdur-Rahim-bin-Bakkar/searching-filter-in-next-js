'use client';
import React, { useEffect, useState } from 'react';
import FoodCard from '../FoodCard/FoodCard';
const Foods = () => {
    const [foods, setFoods] = useState([])
    const [filter, setFilter] = useState('')
    const data = async () => {
        const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods`)
        const foodData = await res.json()
        setFoods(foodData.data)
    }

    const [search, setSearch] = useState('')
    // console.log(search)
    useEffect(() => {
        data()
    }, [])
    const handelSearch = () => {
        const expectedFoods = foods.filter(fd => fd.dish_name.toLowerCase().includes(search.toLowerCase()))

        setFoods(expectedFoods)
    }
    const handelFilter = (e) => {
        console.log(e.target.value)
        const expectedFoods = foods.filter(fd => fd.dish_name.toLowerCase().includes(e.target.value.toLowerCase()))

        setFoods(expectedFoods)
    }
    return (
        <div className='max-w-11/12 mx-auto'>

            <div className="flex gap-3 items-center mt-10">
                <input onChange={(e) => setSearch(e.target.value)} type="text" className='input ' placeholder='Search your food' name="" id="" />
                <button onClick={handelSearch} className='btn'>Search</button>
            </div>
            <select defaultValue={'food'} onChange={handelFilter} name="" id="" className='select mt-5'>
                <option   value="select your foods">select your foods</option>
                <option value="chicken">chicken</option>
                <option value="Burger">Burger</option>
                <option value="Shake">Shake</option>
                <option value="Biriyani">Biriyani</option>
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