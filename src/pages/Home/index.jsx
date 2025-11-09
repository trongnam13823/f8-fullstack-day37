import { Link } from "react-router";

export const Home = () => {
  return (
    <div>
      <h1>Day 37</h1>
      <nav>
        <ul>
          <li>
            <Link to="/edit-avatar">Edit Avatar</Link>
          </li>
          <li>
            <Link to="/use-ref">Use Ref</Link>
          </li>
          <li>
            <Link to="/react-memo">Use Memo</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};
