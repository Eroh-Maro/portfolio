import "./AccessList.css";

// The kinds of account a system lets in.
export default function AccessList({ items }) {
  return (
    <div className="access">
      <span className="access-title">Who gets in:</span>
      <ul>
        {items.map((name) => <li key={name}>{name}</li>)}
      </ul>
    </div>
  );
}
