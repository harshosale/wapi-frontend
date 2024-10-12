export default function Home() {
  const MESSAGES = [
    {
      title: "Analytics and Financials coming soon",
      subtitle:
        "All your invoices under financials and whastapp message reports and performance under analytics",
    },
    {
      title: "Explore our new PAN Verification APIS",
      subtitle:
        "Test 2 types of PAN verification API's: Basic and real time PAN information verification",
    },
    {
      title: "Stay tuned for GST Verification APIS",
      subtitle:
        "Get onboarded GST client with our real time GST verification APIS",
    },
  ];
  return (
    <div style={{ padding: "20px" }}>
      <div style={{ fontSize: "xx-large", fontWeight: "600", padding: "20px" }}>
        What's new
      </div>
      {MESSAGES.map(({ title, subtitle }) => (
        <div style={{ padding: "20px" }}>
          <div
            style={{
              fontSize: "x-large",
              fontWeight: "500",
              paddingBottom: "10px",
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: "large", fontWeight: "500" }}>{subtitle}</div>
        </div>
      ))}
    </div>
  );
}
