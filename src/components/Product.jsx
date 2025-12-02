export default function Product (){
return(
    <>
    <div className=" border-2 m-4  w-75 p-3">

        <img className=" w-75" src="/image.png" alt="" />
    <div>
        <h6>iphone</h6>
        <p className=" text-gray-500">An apple mobile which is nothing like apple</p>
        <p className=" text-green-600 font-bold">477.85$ <span className=" text-red-600 line-through text-sm">549$</span></p>
        
    </div>
    <button className=" bg-blue-700 w-55 p-2 rounded-b-md"><i class="fa-solid fa-basket-shopping"></i>add to cart</button>
       <button className=" border-b-blue-500 border-2 ml-2 p-2"><i className="fa-regular fa-heart"></i></button>
    
    </div>
    </>
)
}