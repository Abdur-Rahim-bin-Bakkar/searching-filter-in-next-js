import FoodCard from "@/components/FoodCard/FoodCard";
import Foods from "@/components/Foods/Foods";
import FoodsSR from "@/components/Foods/FoodsSR";
import Search from "@/components/Foods/Search";
import Image from "next/image";

export default async function Home({ searchParams }) {
  const res = await searchParams;
  const category = await res.category;
  const search = res.search

  const foodRes = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods?category=${category}&search=${search}`)
  const foodData = await foodRes.json()

  return (
    <div className="p-4">
      <Search />
      {/* <FoodsSR/> */}
      <div className="grid md:grid-cols-3 gap-4 ">
        {
          foodData.data.map((food, i) => <FoodCard key={i} food={food} />)
        }
      </div>
    </div>
  );
}
