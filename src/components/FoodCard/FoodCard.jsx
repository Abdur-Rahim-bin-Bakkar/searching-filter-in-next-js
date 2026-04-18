import Image from 'next/image';
import React from 'react';

const FoodCard = ({ food }) => {
    // console.log(food.image_link)
    

        return (
            <div className='p-5 m-5 border border-success rounded-2xl'>
                <Image
                    src={food?.image_link || "https://via.placeholder.com/200"}
                    alt={food?.dish_name || "food image"}
                    width={200}
                    height={200}
                    className='max-w-[80%] mx-auto my-5'
                />
                <h1 className='text-2xl font-bold'>{food.dish_name}</h1>
                <p>{food.description}</p>
            </div>
        );
 
};

export default FoodCard;