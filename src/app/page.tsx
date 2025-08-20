import Image from "next/image";
import Services from "./homepage/Services";
import NewArrivals from "./homepage/NewArrivals";
import TopSection from "./homepage/TopSection";



export default function Home() {
  return (
    <div>
      <TopSection/>
  <NewArrivals/>
    <Services/>
    </div>
  );
}
