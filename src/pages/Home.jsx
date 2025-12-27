import React, { useState, useCallback } from "react";
import Button from "../components/Button";
import Item from "../components/Item";

export default function Home() {
  const [count, setCount] = useState(0);
  const [selected, setSelected] = useState(null);
  const [users, setUsers] = useState([]);

  // useCallback example 1
  const increment = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  // useCallback example 2 (dependency)
  const showCount = useCallback(() => {
    alert(`Count is ${count}`);
  }, [count]);

  // useCallback example 3 (list)
  const handleSelect = useCallback((item) => {
    setSelected(item);
  }, []);

  // useCallback example 4 (API)
  const fetchUsers = useCallback(async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    setUsers(data);
  }, []);

  return (
    <div>
      <h2>useCallback Demo</h2>

      <h3>Counter: {count}</h3>
      <Button onClick={increment} label="Increment" />
      <Button onClick={showCount} label="Show Count" />

      <hr />

      <ul>
        {["A", "B", "C", "D"].map(item => (
          <Item key={item} item={item} onSelect={handleSelect} />
        ))}
      </ul>

      <p>Selected: {selected}</p>

      <hr />

      <button onClick={fetchUsers}>Fetch Users</button>
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}
