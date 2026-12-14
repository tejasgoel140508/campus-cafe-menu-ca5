// TODO Task 1: add a Props type with one field, item (MenuItem), and use it for the
// parameter below.
// TODO Task 2: replace the <img> below with next/image using fill and sizes
// "(max-width: 600px) 100vw, 33vw" and alt={item.name}.
import AddToTray from "./AddToTray";
import { menuItems } from "./menu-data";
import Image from "next/image";

export type MenuItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  veg: boolean;
  calories: number;
};

type Props = { menuItems: MenuItem };

// export default function MenuItem({ menuItems })

// export default function MenuCard({ menuItems }) {
  return (
    <div className="card">
      <div className="card-image">
        <Image
        src={"/images"}
        // alt={item.name}
        fill
        sizes="(max-width: 600px) 100vw, 33vw"
        />
      </div>
      {/* <h3>{item.name}</h3>
      <p>Rs. {item.price}</p>
      <AddToTray name={item.name} /> */}
    </div>
  );
}
