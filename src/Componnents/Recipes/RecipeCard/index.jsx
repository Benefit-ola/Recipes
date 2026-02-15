const Card =({image, name, ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,tags,userId,rating,reviewCount,mealType  })=>{
  return(
<>
  <div className=" border p-6 space-y-4 rounded-md shadow-md text-black  transition-transform transform hover:scale-105 hover-translate-y-2 duration-300 bg-gray-300 mb-4 object-fit">
    <div><img src={image} alt="" className="mb-4" /></div>
<div>
  <h2 className="font-bold text-xl  ">{name}</h2>
  <p>{ingredients}</p>
    <p>{instructions}</p>
    <p>{prepTimeMinutes}</p>
    <p>{cookTimeMinutes}</p>
    <p>{servings}</p>
    <p>{difficulty}</p>
    <p>{cuisine}</p>
    <p>{caloriesPerServing}</p>
    <p>{tags}</p>
    <p>{userId}</p>
    <p>{rating}</p>
    <p>{reviewCount}</p>
    <p>{mealType}</p>
  </div>
  </div>
</>
  )
}
export default Card 