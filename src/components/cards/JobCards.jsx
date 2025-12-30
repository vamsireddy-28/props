const JobCard = ({ companyLogo, role, company, location, experience, salary, jobType }) => {
  return (
    <div
      style={{
        width: "260px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "14px",
        fontFamily: "Arial",
        backgroundColor: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
      }}
    >
      <img
        src={companyLogo}
        alt={company}
        style={{
          width: "100%",
          height: "120px",
          objectFit: "cover",
          borderRadius: "6px"
        }}
      />

      <h3 style={{ fontSize: "16px", margin: "10px 0 4px" }}>{role}</h3>
      <p style={{ margin: "2px 0", color: "#555" }}>{company}</p>
      <p style={{ margin: "2px 0", fontSize: "13px" }}>📍 {location}</p>
      <p style={{ margin: "2px 0", fontSize: "13px" }}>💼 {experience}</p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "8px",
          fontSize: "13px"
        }}
      >
        <strong>₹ {salary}</strong>
        <span>{jobType}</span>
      </div>
    </div>
  );
};
