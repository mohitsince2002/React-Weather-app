function ContectCard({ contacts }) {
  return (
    <div>
      {contacts.map((contact, index) => (
        <div key={index} className="card my-2 p-3">
          <h5>{contact.name}</h5>
          <p>Email: {contact.email}</p>
          <p>Phone: {contact.phone}</p>
          <p>Address: {contact.address}</p>
        </div>
      ))}
    </div>
  );
}

export default ContectCard;
