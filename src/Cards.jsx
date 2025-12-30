import { Component } from "react";
import HotelCards from "./components/cards/HotelCards";
import { hotelCards,foodCards,movieCards,productCards,courseCards } from "./data";
import FoodCards from "./components/cards/FoodCards";
import MovieCards from "./components/cards/MovieCards";
import ProductCatds from "./components/cards/ProductCards";
import CourseCard from "./components/cards/CourseCards";
import Defaultprops from "./components/DefaultProps";
export default class Cards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props.arr)
        return(
            <>
               {/* <div style={{padding:'10px',border:'1px solid gray',margin:'10px'}}>
                    <img src={this.props.ImgSrc} alt=" " style={{width:'200px'}}/>
                    <p>{this.props.Des}</p>
                    <p>{Number(this.props.bool)}</p>
                    <p>{String(this.props.undef)}</p>
                    <p>{String(this.props.null)}</p>
                    <p>{this.props.arr[1]}</p>
                    <p>name is {this.props.obj.name} age is {this.props.obj.age} he has skills {this.props.bool?'yes ⭐⭐⭐⭐⭐':'no'}</p>
                    <p>{this.props.null===null?'nothing':'something'}</p>
               </div> */}
               
               {/* <div style={{padding:'10px',border:'1px solid gray',margin:'10px'}}>
                    <img src={this.props.ImgSrc} alt=" " style={{width:'200px'}}/>
                    <p>{this.props.Des}</p>
               </div>
               <div>
                
               </div> */}

{ 
               <div style={{display:'flex',flexWrap:'wrap'}}>
                {
                hotelCards.map(hotelCard=>{
                    return <HotelCards
                    img={hotelCard.imgSrc}
                    title={hotelCard.title}
                    imgAlt={hotelCard.title}
                    desc={hotelCard.description}
                    loc={hotelCard.location}
                    price={hotelCard.pricePerNight}
                    rate={hotelCard.rating}
                    amenities={hotelCard.amenities}
                    />
                })
               }
               </div>}
            
               <div style={{display:'flex',flexWrap:'wrap'}}>
                {
                    foodCards.map(foodcard=>{
                        return <FoodCards 
                        img={foodcard.imgSrc}
                        title={foodcard.title}
                        desc={foodcard.description}
                        cate={foodcard.category}
                        price={foodcard.price}
                        rating={foodcard.rating}
                        />
                    })
                }
               </div>

               <div style={{display:'flex',flexWrap:'wrap'}}>
                {
                    movieCards.map((movieCard)=>{
                        return <MovieCards
                        img={movieCard.imgSrc}
                        title={movieCard.title}
                        desc={movieCard.description}
                        genre={movieCard.genre}
                        releaseYear={movieCard.releaseYear}
                        rating={movieCard.rating}
                        />
                    })
                }
               </div>

               <div style={{display:'flex',flexWrap:'wrap'}}>
                {
                    productCards.map((productCard)=>{
                        return <ProductCatds
                        img={productCard.imgSrc}
                        title={productCard.title}
                        desc={productCard.description}
                        brand={productCard.brand}
                        rating={productCard.rating}
                        instock={productCard.inStock}
                        />
                    })
                }
               </div>
               <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                    {
                      courseCards.map((courseCard, index) => (
                        <CourseCard
                          key={index}
                          thumbnail={courseCard.thumbnail}
                          title={courseCard.title}
                          instructor={courseCard.instructor}
                          duration={courseCard.duration}
                          level={courseCard.level}
                          price={courseCard.price}
                          rating={courseCard.rating}
                        />
                      ))
                    }
                </div>
                
            </>
        )
    }
}