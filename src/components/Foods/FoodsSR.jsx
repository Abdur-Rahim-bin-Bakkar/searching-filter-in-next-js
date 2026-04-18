import React from 'react';
import Search from './Search';

const FoodsSR = () => {
    // const res = searchParams;
    // console.log(res, 'res')

    // const data = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods?category=${category}&search=${search}`)
    return (
        <div className='max-w-11/12 mx-auto'>

            <Search/>
            <h1>holare hola me hoj bola</h1>


            <div className="grid md:grid-cols-3 gap-4 ">
                {/* {
                    foods.map((food, i) => <FoodCard key={i} food={food} />)
                } */}
            </div>
        </div>
    );
};

export default FoodsSR;