import { Menu } from "./menu.jsx";

export const MenuList = ({ menulist }) => {
  return (
    <ul>
      {menulist.map((menu) => (
        <Menu menu={menu} />
      ))}
    </ul>
  );
};
