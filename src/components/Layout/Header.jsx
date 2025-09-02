import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../slices/userSlice";  // ✅ fixed path

function Header() {
  const { name, loggedIn } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  return (
    <header>
      {loggedIn ? (
        <>
          <p>Welcome, {name}</p>
          <button onClick={() => dispatch(logout())}>Logout</button>
        </>
      ) : (
        <p>Please log in</p>
      )}
    </header>
  );
}

export default Header;

