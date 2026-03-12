export default function User({ user }) {
  const { name, email, phone } = user;

  return (
    <div className="card">
      <h3>User Name: {name}</h3>
      <p>User Email: {email}</p>
      <p>User Phone: {phone}</p>
    </div>
  );
}
