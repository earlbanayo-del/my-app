export default function DashboardPage() {
  const stats = [
    { title: "Total Employees", value: 25 },
    { title: "Active Projects", value: 8 },
    { title: "Pending Tasks", value: 14 },
    { title: "Monthly Revenue", value: "$12,500" },
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1 style={{ marginBottom: "30px" }}>Dashboard Overview 📊</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {stats.map((stat, index) => (
          <div
            key={index}
            style={{
              padding: "20px",
              borderRadius: "12px",
              backgroundColor: "#f4f4f4",
              boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
            }}
          >
            <h3 style={{ marginBottom: "10px", fontSize: "16px" }}>
              {stat.title}
            </h3>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
