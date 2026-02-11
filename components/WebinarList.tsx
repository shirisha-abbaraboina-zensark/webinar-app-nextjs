import WebinarCard from "./WebinarCard";

const webinars = [
  {
    title: "Driving Digital Transformation with Modern Technologies",
    speaker: "John Doe",
    role: "Technology Consultant, Zensark",
    date: "20 February 2026",
    time: "11:00 AM IST",
    image:
      "https://img.freepik.com/free-photo/view-futuristic-music-robot-droid_23-2151072910.jpg?semt=ais_hybrid&w=740&q=80",
    link: "https://events.teams.microsoft.com/event/e74b302f-dfb9-4004-b93c-7c4642628cee@cbffb725-51c7-40b5-9eee-875024a3ffe0",
  },
  {
    title: "Building Scalable Cloud-Native Applications",
    speaker: "Jane Smith",
    role: "Cloud Architect, Contoso",
    date: "10 March 2026",
    time: "2:00 PM IST",
    image:
      "https://img.freepik.com/free-photo/view-futuristic-music-robot-droid_23-2151072910.jpg?semt=ais_hybrid&w=740&q=80",
    link: "https://events.teams.microsoft.com/event/df913066-4baf-4326-8f05-cef604f6c28e@cbffb725-51c7-40b5-9eee-875024a3ffe0",
  },
  {
    title: " AI Learning Lab Webinar Series",
    speaker: "Jane Smith",
    role: "Cloud Architect, Contoso",
    date: "3 Feb 2026",
    time: "3:35 PM IST",
    image:
      "https://img.freepik.com/free-photo/view-futuristic-music-robot-droid_23-2151072910.jpg?semt=ais_hybrid&w=740&q=80",
    link: "https://events.teams.microsoft.com/event/4650ea4a-172d-46b5-8faa-9a9a1816dc12@cbffb725-51c7-40b5-9eee-875024a3ffe0",
  },
];

const ondemand = [
  {
    title: "AI Learning Lab Webinar Series",
    speaker: "Alex Johnson",
    role: "Senior Engineer, Zensark",
    date: "Available on-demand",
    time: "3:30 PM IST",
    image:
      "https://img.freepik.com/free-vector/wireframe-robot-ai-artificial-intelligence-robotic-hand-machine-learning-cyber-mind-domination-concept_127544-852.jpg?t=st=1770208673~exp=1770212273~hmac=5485073f6c59e90a6760d9f93692b3f01fb18799dfb2c56cdb46841a54d4fc85&w=1060",
    link: "https://events.teams.microsoft.com/event/4650ea4a-172d-46b5-8faa-9a9a1816dc12@cbffb725-51c7-40b5-9eee-875024a3ffe0?vod&attendeeId=d7c03e63-5590-4d89-b657-cd95f31d2651",
    ctaLabel: "Watch",
  },
  {
    title: "On-demand: Introduction to AI and Machine Learning Practices",
    speaker: "Priya Kumar",
    role: "AI Engineer Lead, Zensark",
    date: "Available on-demand",
    time: "09:00 AM IST",
    image:
      "https://img.freepik.com/free-vector/ai-technology-microchip-background-vector-digital-transformation-concept_53876-112222.jpg?t=st=1770208866~exp=1770212466~hmac=e0f028aaa15d343d836632f5b79bcde38b9fa9b810c0fe68596969631927ad24&w=1060",
    link: "https://events.teams.microsoft.com/event/4650ea4a-172d-46b5-8faa-9a9a1816dc12@cbffb725-51c7-40b5-9eee-875024a3ffe0?vod&attendeeId=d7c03e63-5590-4d89-b657-cd95f31d2651",
    ctaLabel: "Watch",
  },
];

export default function WebinarList() {
  return (
    <>
      <section style={{ padding: "60px 40px", background: "#f8f9fb" }}>
        <h2 style={{ marginBottom: "30px" }}>Upcoming Webinars</h2> 
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
        }}
      >
        {webinars.map((w, i) => (
          <WebinarCard key={i} webinar={w} />
        ))}
      </div>
    </section>

    <section style={{ padding: "60px 40px" }}>
      <h2 style={{ marginBottom: "30px" }}>Watch On-demand Webinars</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
        }}
      >
        {ondemand.map((w, i) => (
          <WebinarCard key={`on-${i}`} webinar={w} />
        ))}
      </div>
    </section>
    </>
  );
}
