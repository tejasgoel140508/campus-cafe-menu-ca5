import { menuItems } from "./menu-data";

export default function CalorieTable() {
  return (
    <div>
      <h2>Calories per dish</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Dish</th>
            <th scope="col">Calories</th>
          </tr>
        </thead>
        <tbody>
          {menuItems.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.calories} kcal</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
