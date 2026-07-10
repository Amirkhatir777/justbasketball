export default function CourtBackground() {
  return (
    <div className="court-bg" aria-hidden="true">
      <div className="base" />
      <div className="beam b1" />
      <div className="beam b2" />
      <svg className="court-lines" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
        <circle cx="1250" cy="150" r="180" fill="none" stroke="#F5BE52" strokeWidth={2} />
        <path d="M1600,150 A420,420 0 0 1 1180,530" fill="none" stroke="#FF4B1F" strokeWidth={2} />
        <line x1="1600" y1="150" x2="1600" y2="800" stroke="#F5BE52" strokeWidth={2} />
        <circle cx="120" cy="880" r="220" fill="none" stroke="#FF4B1F" strokeWidth={2} />
        <path d="M0,650 A420,420 0 0 0 380,1000" fill="none" stroke="#F5BE52" strokeWidth={2} />
      </svg>
      <svg className="seam-lines" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
        <path d="M-100,300 C 300,150 500,450 900,250 S 1500,350 1800,150" fill="none" stroke="#FF4B1F" strokeWidth={3} />
        <path d="M-100,750 C 350,600 550,900 950,700 S 1500,800 1800,600" fill="none" stroke="#F5BE52" strokeWidth={3} />
      </svg>
      <span className="spark" style={{ width: 5, height: 5, top: "18%", left: "22%", animationDelay: "0s" }} />
      <span className="spark" style={{ width: 3, height: 3, top: "32%", left: "70%", animationDelay: "1.5s" }} />
      <span className="spark" style={{ width: 4, height: 4, top: "60%", left: "12%", animationDelay: "3s" }} />
      <span className="spark" style={{ width: 3, height: 3, top: "75%", left: "55%", animationDelay: "2s" }} />
      <span className="spark" style={{ width: 5, height: 5, top: "45%", left: "88%", animationDelay: "4s" }} />
    </div>
  );
}
