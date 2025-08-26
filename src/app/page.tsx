import Image from "next/image";
import Services from "./homepage/Services";
import NewArrivals from "./homepage/NewArrivals";
import TopSection from "./homepage/TopSection";
import Banner from "./homepage/Banner";
import Categories from "./homepage/Categories";
import ProductCard from "./homepage/BestSellingproducts";
import FlashSales from "./homepage/FlashSales";
import Products from "./homepage/Products";



export default function Home() {
  return (
    <div>
      <TopSection/>
       {/* <ProductCard/>  */}
      
      <FlashSales/>
      <Categories/>
      <Banner/>
      <Products/>
  <NewArrivals/>
    <Services/>
    </div>
  );
}
