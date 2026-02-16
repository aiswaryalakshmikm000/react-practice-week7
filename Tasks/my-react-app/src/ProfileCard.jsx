function ProfileCard({ props }) {
  return (
    <div>
      {props.map((val) => {
        return (
          <>
            <h2>name: {val.name}</h2>
            <p>email: {val.email}</p>
            <p>Phone: {val.phone}</p>
            <p>Website: {val.website}</p>
            <p>Company: {val.company.name}</p>
          </>
        );
      })}
    </div>
  );
}

export default ProfileCard;
