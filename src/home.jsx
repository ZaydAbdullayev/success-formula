import { useState } from "react";
import {
  FaClock,
  FaBullseye,
  FaLeaf,
  FaDumbbell,
  FaHandshake,
  FaDice,
  FaDollarSign,
  FaChartLine,
  FaStar,
  FaRocket,
  FaLightbulb,
  FaCheckCircle,
  FaExclamationTriangle,
  FaRedo,
  FaFlask,
  FaEdit,
  FaChartBar,
  FaSun,
  FaBan,
  FaFlag,
  FaRunning,
} from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";

export function App() {
  const [timeInvested, setTimeInvested] = useState(4);
  const [skillLevel, setSkillLevel] = useState(3);
  const [luckFactor, setLuckFactor] = useState(5);
  const [discipline, setDiscipline] = useState({
    wakeUpEarly: false,
    noDistractions: false,
    dailyGoals: false,
    exercise: false,
  });
  const [connections, setConnections] = useState("medium");
  const [riskTolerance, setRiskTolerance] = useState(5);
  const [startupCapital, setStartupCapital] = useState(200);
  const [consistency, setConsistency] = useState(6);
  const [originality, setOriginality] = useState(5);
  const [confidence, setConfidence] = useState(7);
  const [showResult, setShowResult] = useState(false);

  const calculateSuccess = () => {
    const disciplineScore = Object.values(discipline).filter(Boolean).length;
    const connectionsScore =
      connections === "low" ? 2 : connections === "medium" ? 5 : 8;

    const baseScore =
      timeInvested * 0.15 +
      skillLevel * 0.12 +
      luckFactor * 0.08 +
      disciplineScore * 0.1 +
      connectionsScore * 0.1 +
      riskTolerance * 0.08 +
      (startupCapital / 1000) * 0.07 +
      consistency * 0.12 +
      originality * 0.1 +
      confidence * 0.08;

    return Math.min(Math.round(baseScore * 10), 95);
  };

  const getStrengths = () => {
    const strengths = [];
    if (timeInvested >= 8) strengths.push("High time investment");
    if (skillLevel >= 8) strengths.push("Expert skill level");
    if (Object.values(discipline).filter(Boolean).length >= 3)
      strengths.push("Great discipline");
    if (connections === "strong") strengths.push("Strong network");
    if (consistency >= 8) strengths.push("Excellent consistency");
    if (confidence >= 8) strengths.push("High confidence");
    if (originality >= 8) strengths.push("Very original ideas");

    return strengths.length > 0 ? strengths : ["Balanced approach"];
  };

  const getWeaknesses = () => {
    const weaknesses = [];
    if (timeInvested <= 3) weaknesses.push("Low time investment");
    if (skillLevel <= 3) weaknesses.push("Need more skill development");
    if (Object.values(discipline).filter(Boolean).length <= 1)
      weaknesses.push("Weak discipline");
    if (connections === "low") weaknesses.push("Limited network");
    if (consistency <= 3) weaknesses.push("Inconsistent effort");
    if (confidence <= 3) weaknesses.push("Low confidence");
    if (originality <= 3) weaknesses.push("Low originality");

    return weaknesses;
  };

  const getAdvice = () => {
    const advice = [];
    if (timeInvested <= 4)
      advice.push("Consider dedicating more hours daily to your goals");
    if (skillLevel <= 5)
      advice.push("Focus on skill development through courses or practice");
    if (Object.values(discipline).filter(Boolean).length <= 2)
      advice.push("Build better daily habits and routines");
    if (connections === "low")
      advice.push("Network more - attend events, join communities");
    if (originality <= 4)
      advice.push("Try brainstorming 3 new angles for your idea");
    if (confidence <= 4)
      advice.push("Work on building self-confidence through small wins");

    return advice.length > 0
      ? advice[0]
      : "Keep up the great work and stay consistent!";
  };

  const successPercentage = showResult ? calculateSuccess() : 0;
  const strengths = showResult ? getStrengths() : [];
  const weaknesses = showResult ? getWeaknesses() : [];
  const advice = showResult ? getAdvice() : "";

  const cardStyle = {
    backgroundColor: "#F5F1E8",
    border: "3px solid #2D1810",
    borderRadius: "15px",
    boxShadow: "5px 5px 0px rgba(0,0,0,0.2)",
    padding: "2rem",
    margin: "1rem 0",
  };

  const sliderStyle = {
    width: "100%",
    height: "8px",
    borderRadius: "5px",
    background: "#ddd",
    outline: "none",
    border: "2px solid #2D1810",
  };

  const buttonStyle = {
    backgroundColor: "#FF6B35",
    color: "white",
    border: "3px solid #2D1810",
    borderRadius: "15px",
    fontFamily: "Comic Sans MS, cursive",
    fontWeight: "bold",
    boxShadow: "4px 4px 0px rgba(0,0,0,0.3)",
    padding: "1rem 2rem",
    fontSize: "1.25rem",
    cursor: "pointer",
    transform: "rotate(-1deg)",
    transition: "transform 0.2s",
  };

  const labelStyle = {
    fontFamily: "Comic Sans MS, cursive",
    color: "#2D1810",
    fontSize: "1.125rem",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    marginBottom: "0.75rem",
  };

  return (
    <div
      className="w-[100vw] min-h-screen p-4 md:p-8"
      style={{
        backgroundColor: "#D4B896",
        backgroundImage: `
        linear-gradient(90deg, rgba(139,69,19,0.1) 1px, transparent 1px),
        linear-gradient(rgba(139,69,19,0.1) 1px, transparent 1px)
      `,
        backgroundSize: "20px 20px",
      }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 relative">
          <h1
            className="text-4xl md:text-6xl font-bold mb-4 transform -rotate-1 flex items-center justify-center gap-4"
            style={{
              fontFamily: "Comic Sans MS, cursive",
              color: "#2D1810",
              textShadow: "2px 2px 0px rgba(0,0,0,0.1)",
              filter: "drop-shadow(1px 1px 0px rgba(0,0,0,0.3))",
            }}
          >
            The Success Formula <FaStar className="text-yellow-200" />
          </h1>
          <div className="absolute -top-2 -right-4 text-2xl transform rotate-12">
            <FaEdit className="text-gray-600" />
          </div>
          <div className="absolute -bottom-2 -left-4 text-2xl transform -rotate-12">
            <FaLightbulb className="text-yellow-200" />
          </div>
          <p
            className="text-lg text-gray-700 font-medium transform rotate-0.5"
            style={{ fontFamily: "Comic Sans MS, cursive" }}
          >
            Build your personal recipe for success!
          </p>
          <button
            style={{ ...buttonStyle, backgroundColor: "#2D1810" }}
            className="m-auto mt-5 flex items-center gap-2 "
            onClick={() =>
              window.open("https://twitter.com/yourprofile", "_blank")
            }
          >
            <RiTwitterXFill /> Follow Us
          </button>
        </div>

        {/* Input Form */}
        <div style={{ ...cardStyle, transform: "rotate(-0.5deg)" }}>
          <div className="grid gap-8 md:grid-cols-2">
            {/* Time Invested */}
            <div className="space-y-3">
              <label style={labelStyle}>
                <FaClock className="text-blue-600" /> Time Invested (hours/day):{" "}
                {timeInvested}h
              </label>
              <input
                type="range"
                min="1"
                max="12"
                value={timeInvested}
                onChange={(e) => setTimeInvested(Number(e.target.value))}
                style={sliderStyle}
              />
              <div className="text-sm text-gray-600 italic">
                More hours = more progress!
              </div>
            </div>

            {/* Skill Level */}
            <div className="space-y-3">
              <label style={labelStyle}>
                <FaBullseye className="text-red-600" /> Skill Level:{" "}
                {skillLevel}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={skillLevel}
                onChange={(e) => setSkillLevel(Number(e.target.value))}
                style={sliderStyle}
              />
              <div className="text-sm text-gray-600 italic">
                Beginner → Master
              </div>
            </div>

            {/* Luck Factor */}
            <div className="space-y-3">
              <label style={labelStyle}>
                <FaLeaf className="text-green-600" /> Luck Factor: {luckFactor}
                /10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={luckFactor}
                onChange={(e) => setLuckFactor(Number(e.target.value))}
                style={sliderStyle}
              />
              <div className="text-sm text-gray-600 italic">
                Sometimes you need a little luck!
              </div>
            </div>

            {/* Discipline */}
            <div className="space-y-3">
              <label style={labelStyle}>
                <FaDumbbell className="text-purple-600" /> Discipline Habits:
              </label>
              <div className="space-y-2">
                {[
                  {
                    key: "wakeUpEarly",
                    label: "Wake up early",
                    icon: <FaSun className="text-yellow-200" />,
                  },
                  {
                    key: "noDistractions",
                    label: "No distractions",
                    icon: <FaBan className="text-red-500" />,
                  },
                  {
                    key: "dailyGoals",
                    label: "Set daily goals",
                    icon: <FaFlag className="text-blue-500" />,
                  },
                  {
                    key: "exercise",
                    label: "Regular exercise",
                    icon: <FaRunning className="text-green-500" />,
                  },
                ].map(({ key, label, icon }) => (
                  <div key={key} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={key}
                      checked={discipline[key]}
                      onChange={(e) =>
                        setDiscipline((prev) => ({
                          ...prev,
                          [key]: e.target.checked,
                        }))
                      }
                      style={{
                        width: "18px",
                        height: "18px",
                        border: "2px solid #2D1810",
                        borderRadius: "3px",
                      }}
                    />
                    <label
                      htmlFor={key}
                      className="text-sm text-[#2D1810] font-medium flex items-center gap-2"
                      style={{ fontFamily: "Comic Sans MS, cursive" }}
                    >
                      {icon} {label}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Connections */}
            <div className="space-y-3">
              <label style={labelStyle}>
                <FaHandshake className="text-orange-600" /> Network Connections:
              </label>
              <div className="space-y-2">
                {["low", "medium", "strong"].map((value) => (
                  <div key={value} className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id={value}
                      name="connections"
                      value={value}
                      checked={connections === value}
                      onChange={(e) => setConnections(e.target.value)}
                      style={{
                        width: "18px",
                        height: "18px",
                        border: "2px solid #2D1810",
                      }}
                    />
                    <label
                      htmlFor={value}
                      style={{
                        fontFamily: "Comic Sans MS, cursive",
                        textTransform: "capitalize",
                      }}
                      className="text-[#2D1810]"
                    >
                      {value}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Risk Tolerance */}
            <div className="space-y-3">
              <label style={labelStyle}>
                <FaDice className="text-indigo-600" /> Risk Tolerance:{" "}
                {riskTolerance}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={riskTolerance}
                onChange={(e) => setRiskTolerance(Number(e.target.value))}
                style={sliderStyle}
              />
              <div className="text-sm text-gray-600 italic">
                Safe → High Risk
              </div>
            </div>

            {/* Startup Capital */}
            <div className="space-y-3">
              <label style={labelStyle}>
                <FaDollarSign className="text-green-600" /> Startup Capital: $
                {startupCapital}
              </label>
              <input
                type="range"
                min="0"
                max="1000"
                step="50"
                value={startupCapital}
                onChange={(e) => setStartupCapital(Number(e.target.value))}
                style={sliderStyle}
              />
              <div className="text-sm text-gray-600 italic">$0 → $1000</div>
            </div>

            {/* Consistency */}
            <div className="space-y-3">
              <label style={labelStyle}>
                <FaChartLine className="text-teal-600" /> Consistency:{" "}
                {consistency}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={consistency}
                onChange={(e) => setConsistency(Number(e.target.value))}
                style={sliderStyle}
              />
              <div className="text-sm text-gray-600 italic">
                Sporadic → Rock Solid
              </div>
            </div>

            {/* Originality */}
            <div className="space-y-3">
              <label style={labelStyle}>
                <FaStar className="text-yellow-600" /> Originality of Idea:{" "}
                {originality}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={originality}
                onChange={(e) => setOriginality(Number(e.target.value))}
                style={sliderStyle}
              />
              <div className="text-sm text-gray-600 italic">
                Common → Revolutionary
              </div>
            </div>

            {/* Confidence */}
            <div className="space-y-3">
              <label style={labelStyle}>
                <FaRocket className="text-pink-600" /> Confidence Level:{" "}
                {confidence}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={confidence}
                onChange={(e) => setConfidence(Number(e.target.value))}
                style={sliderStyle}
              />
              <div className="text-sm text-gray-600 italic">
                Doubtful → Unstoppable
              </div>
            </div>
          </div>

          {/* Calculate Button */}
          <div className="text-center mt-8">
            <button
              onClick={() => setShowResult(true)}
              style={buttonStyle}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "rotate(0deg)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "rotate(-1deg)")
              }
              className="flex items-center gap-3 mx-auto"
            >
              <FaFlask /> Mix My Success Formula!
            </button>
          </div>
        </div>

        {/* Results */}
        {showResult && (
          <div style={{ ...cardStyle, transform: "rotate(0.5deg)" }}>
            <div className="text-center mb-6">
              <h2
                className="text-3xl md:text-4xl font-bold mb-4 transform -rotate-1 flex items-center justify-center gap-3"
                style={{
                  fontFamily: "Comic Sans MS, cursive",
                  color: "#2D1810",
                }}
              >
                <FaChartBar /> Your Success Formula Results!
              </h2>

              <div
                className="text-6xl md:text-8xl font-bold mb-4 transform rotate-1"
                style={{
                  fontFamily: "Comic Sans MS, cursive",
                  color:
                    successPercentage >= 70
                      ? "#22C55E"
                      : successPercentage >= 50
                      ? "#F59E0B"
                      : "#EF4444",
                }}
              >
                {successPercentage}%
              </div>

              <p
                className="text-xl text-gray-700 font-medium"
                style={{ fontFamily: "Comic Sans MS, cursive" }}
              >
                Success Probability
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {/* Strengths */}
              <div className="space-y-3">
                <h3
                  className="text-xl font-bold flex items-center gap-2"
                  style={{
                    fontFamily: "Comic Sans MS, cursive",
                    color: "#22C55E",
                  }}
                >
                  <FaCheckCircle /> Your Strengths:
                </h3>
                <ul className="space-y-2">
                  {strengths.map((strength, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-gray-700"
                      style={{ fontFamily: "Comic Sans MS, cursive" }}
                    >
                      <span className="text-green-500">•</span>
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="space-y-3">
                <h3
                  className="text-xl font-bold flex items-center gap-2"
                  style={{
                    fontFamily: "Comic Sans MS, cursive",
                    color: "#F59E0B",
                  }}
                >
                  <FaExclamationTriangle /> Areas to Improve:
                </h3>
                <ul className="space-y-2">
                  {weaknesses.length > 0 ? (
                    weaknesses.map((weakness, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-gray-700"
                        style={{ fontFamily: "Comic Sans MS, cursive" }}
                      >
                        <span className="text-orange-500">•</span>
                        {weakness}
                      </li>
                    ))
                  ) : (
                    <li
                      className="text-gray-700 flex items-center gap-2"
                      style={{ fontFamily: "Comic Sans MS, cursive" }}
                    >
                      <FaStar className="text-yellow-200" />
                      Looking good! Keep it up!
                    </li>
                  )}
                </ul>
              </div>
            </div>

            {/* Advice */}
            <div
              className="mt-6 p-4 rounded-lg transform -rotate-0.5"
              style={{
                backgroundColor: "#E0F2FE",
                border: "2px dashed #0369A1",
              }}
            >
              <h3
                className="text-xl font-bold mb-2 flex items-center gap-2"
                style={{
                  fontFamily: "Comic Sans MS, cursive",
                  color: "#0369A1",
                }}
              >
                <FaLightbulb /> Personal Advice:
              </h3>
              <p
                className="text-gray-700 font-medium"
                style={{ fontFamily: "Comic Sans MS, cursive" }}
              >
                {advice}
              </p>
            </div>

            {/* Recalculate Button */}
            <div className="text-center mt-6">
              <button
                onClick={() => setShowResult(false)}
                style={{
                  ...buttonStyle,
                  backgroundColor: "transparent",
                  color: "#2D1810",
                  transform: "rotate(1deg)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "rotate(-1deg)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "rotate(1deg)")
                }
                className="flex items-center gap-2 mx-auto"
              >
                <FaRedo /> Adjust Formula
              </button>
            </div>
          </div>
        )}

        {/* Footer Doodles */}
        <div className="text-center mt-8 space-y-2">
          <div className="flex justify-center items-center gap-4 text-2xl">
            <FaStar className="text-yellow-200" />
            <FaRocket className="text-blue-500" />
            <FaDumbbell className="text-purple-500" />
            <FaBullseye className="text-red-500" />
            <FaStar className="text-yellow-200" />
          </div>
          <p
            className="text-gray-600 italic"
            style={{ fontFamily: "Comic Sans MS, cursive" }}
          >
            Remember: Success is a journey, not a destination!
          </p>
        </div>
      </div>
    </div>
  );
}
