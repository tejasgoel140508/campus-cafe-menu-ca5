// TODO Task 1: add a Props type with one field, item (MenuItem), and use it for the
// parameter below.
// TODO Task 2: replace the <img> below with next/image using fill and sizes
// "(max-width: 600px) 100vw, 33vw" and alt={item.name}.

import AddToTray from "./AddToTray";
import Image from "next/image";
import type { MenuItem } from "./menu-data";

type Props = {
  item: MenuItem;
};

export default function MenuCard({ item }: Props) {
  return (
    <div className="card">
      <div className="card-image">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 600px) 100vw, 33vw"
        />
      </div>
      <h3>{item.name}</h3>
      <p>Rs. {item.price}</p>
      <AddToTray name={item.name} />
    </div>
  );
}
