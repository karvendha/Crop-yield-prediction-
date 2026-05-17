import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./CropDetailpage.css";

function CropDetailPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cropData } = location.state || {};
  const [lang, setLang] = useState("en");

  if (!cropData) {
    return (
      <div className="crop-detail-page error-container">
        <div className="error-card">
          <h3>❌ No crop data available.</h3>
          <button className="back-button" onClick={() => navigate("/")}>
            ⬅️ Go Back
          </button>
        </div>
      </div>
    );
  }

  const translations = {
    en: {
      probability: "Probability",
      msp: "MSP",
      season: "Season",
      ideal_temp: "Ideal Temperature",
      ph_range: "pH Range",
      rainfall: "Rainfall Requirement",
      soil_type: "Soil Type",
      water_needs: "Water Needs",
      description:
        "This is a recommended crop based on your soil and weather input. Ensure optimal practices for best yield.",
      back: "Back to Results",
    },
    hi: {
      probability: "संभाव्यता",
      msp: "न्यूनतम समर्थन मूल्य (एमएसपी)",
      season: "ऋतु",
      ideal_temp: "आदर्श तापमान",
      ph_range: "pH सीमा",
      rainfall: "वर्षा आवश्यकता",
      soil_type: "मिट्टी का प्रकार",
      water_needs: "जल आवश्यकता",
      description:
        "यह आपकी मिट्टी और मौसम के अनुसार अनुशंसित फसल है। सर्वोत्तम उपज के लिए उपयुक्त तरीकों का पालन करें।",
      back: "परिणामों पर लौटें",
    },
    te: {
      probability: "సంభావ్యత",
      msp: "కనీస మద్దతు ధర (MSP)",
      season: "ఋతువు",
      ideal_temp: "ఆదర్శ ఉష్ణోగ్రత",
      ph_range: "pH శ్రేణి",
      rainfall: "వర్షపాతం అవసరం",
      soil_type: "నేల రకం",
      water_needs: "నీటి అవసరం",
      description:
        "ఇది మీ నేల మరియు వాతావరణ ఆధారంగా సిఫార్సు చేయబడిన పంట. ఉత్తమ దిగుబడి కోసం సరైన విధానాలను అనుసరించండి.",
      back: "ఫలితాలకు తిరిగి వెళ్ళు",
    },
    ta: {
      probability: "நிகழ்தகவு",
      msp: "குறைந்தபட்ச ஆதரவு விலை (MSP)",
      season: "பருவம்",
      ideal_temp: "சிறந்த வெப்பநிலை",
      ph_range: "pH வரம்பு",
      rainfall: "மழைப்பொழிவு தேவை",
      soil_type: "மண் வகை",
      water_needs: "நீர் தேவை",
      description:
        "இது உங்கள் மண் மற்றும் வானிலை அடிப்படையில் பரிந்துரைக்கப்படும் பயிர் ஆகும். சிறந்த விளைச்சலுக்கு உகந்த நடைமுறைகளைப் பின்பற்றவும்.",
      back: "முடிவுகளுக்குத் திரும்பு",
    },
  };

  const t = translations[lang];

  const getSeasonColor = (season) => {
    switch ((season || "").toLowerCase()) {
      case "kharif":
        return "#4caf50";
      case "rabi":
        return "#ff9800";
      case "zaid":
        return "#03a9f4";
      case "perennial":
        return "#8e24aa";
      case "all season":
        return "#607d8b";
      default:
        return "#9e9e9e";
    }
  };

  const cropInfo = {
    wheat: {
      temperature: "10–25°C",
      ph: "6.0–7.0",
      rainfall: "30–100 cm",
      soil: "Well-drained loamy",
      water: "Moderate",
    },
    rice: {
      temperature: "20–30°C",
      ph: "5.5–6.5",
      rainfall: "100–200 cm",
      soil: "Clayey",
      water: "High",
    },
    sugarcane: {
      temperature: "20–35°C",
      ph: "6.5–7.5",
      rainfall: "75–150 cm",
      soil: "Alluvial/loam",
      water: "Very High",
    },
    maize: {
      temperature: "18–27°C",
      ph: "5.5–7.5",
      rainfall: "50–100 cm",
      soil: "Well-drained loamy",
      water: "Moderate",
    },
  };

  const cropDetails = cropInfo[cropData.crop.toLowerCase()] || {};

  return (
    <div className="crop-detail-page">
      <div className="lang-selector-wrapper">
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="lang-selector"
        >
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
          <option value="te">తెలుగు</option>
          <option value="ta">தமிழ்</option>
        </select>
      </div>

      <div className="crop-content">
        <h2 className="crop-title">
          {cropData.crop.toUpperCase()}{" "}
          <span
            className="season-badge"
            style={{
              backgroundColor: getSeasonColor(cropData.season),
            }}
            title={`Season: ${cropData.season}`}
          >
            {cropData.season}
          </span>
        </h2>

        <div className="image-wrapper">
          <img
            src={`/crops/${cropData.crop.toLowerCase()}.png`}
            alt={cropData.crop}
            className="crop-image"
            onError={(e) => {
              e.target.src = "/crops/fallback.png";
              e.target.onerror = null;
            }}
          />
        </div>

        <div className="details-card">
          <div className="detail-row">
            <span className="detail-label">{t.probability}:</span>
            <span className="detail-value">
              <span className="probability-value">{cropData.probability}%</span>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${cropData.probability}%` }}
                ></div>
              </div>
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-label">{t.msp}:</span>
            <span className="detail-value">
              {cropData.msp !== "N/A" ? `₹${cropData.msp.toLocaleString("en-IN")}` : "N/A"}
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-label">{t.ideal_temp}:</span>
            <span className="detail-value">{cropDetails.temperature || "N/A"}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">{t.ph_range}:</span>
            <span className="detail-value">{cropDetails.ph || "N/A"}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">{t.rainfall}:</span>
            <span className="detail-value">{cropDetails.rainfall || "N/A"}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">{t.soil_type}:</span>
            <span className="detail-value">{cropDetails.soil || "N/A"}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">{t.water_needs}:</span>
            <span className="detail-value">{cropDetails.water || "N/A"}</span>
          </div>

          <div className="description-box">
            <p>{t.description}</p>
          </div>
        </div>

        <button className="back-button" onClick={() => navigate(-1)}>
          🔙 {t.back}
        </button>
      </div>
    </div>
  );
}

export default CropDetailPage;