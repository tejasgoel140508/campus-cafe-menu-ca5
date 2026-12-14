// TODO Task 2: replace the <img> below with next/image (width 1200, height 600, priority).
// TODO Task 4: replace the CalorieTable import with a next/dynamic import that shows
// "Loading calorie table..." while it loads.
import MenuList from "./MenuList";
import dynamic from "next/dynamic";
import { menuItems } from "./menu-data";
import Image from "next/image";

dynamic(() => import("./CalorieTable"), { loading: () => <p>Loading calorie table...</p>})

export default function HomePage() {
  return (
    <main>
      <Image 
      src={"/images/hero.jpg"} 
      width={1200}
      height={600}
      priority
      alt="A table set for a campus lunch" />
      <h1>Campus Cafe Menu</h1>
      <MenuList items={menuItems} loading={false} />
    </main>
  );
}
