import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ResultPage.css";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { input, suggestions, fertilizer, npk } = location.state || {};

  const [lang, setLang] = React.useState("en");

  if (!input || !suggestions || suggestions.length === 0) {
    return (
      <div className="result-container">
        <h3>No prediction found.</h3>
        <button className="btn-primary" onClick={() => navigate("/")}>
          ⬅️ Go Back
        </button>
      </div>
    );
  }

  const handleCropClick = (crop) => {
    navigate(`/crop/${crop.crop.toLowerCase()}`, {
      state: { cropData: crop },
    });
  };

  const translations = {
    en: {
      topSuggestions: "🌾 Predicted Crop",
      otherSuggestions: "🌿 Other Crop Suggestions",
      probability: "📊 Probability",
      msp: "💰 MSP",
      season: "🌱 Season",
      inputDetails: "📋 Input Details",
      fertilizerSuggestion: "🧪 Fertilizer Suggestion",
      npk: "🧫 NPK Recommendation",
      predictAgain: "🔁 Predict Again",
    },
    hi: {
      topSuggestions: "🌾 भविष्यवाणी की गई फसल",
      otherSuggestions: "🌿 अन्य फसल सुझाव",
      probability: "📊 संभाव्यता",
      msp: "💰 न्यूनतम समर्थन मूल्य (एमएसपी)",
      season: "🌱 ऋतु",
      inputDetails: "📋 इनपुट विवरण",
      fertilizerSuggestion: "🧪 उर्वरक सुझाव",
      npk: "🧫 एनपीके सिफारिश",
      predictAgain: "🔁 फिर से भविष्यवाणी करें",
    },
    te: {
      topSuggestions: "🌾 అంచనా వేసిన పంట",
      otherSuggestions: "🌿 ఇతర పంట సూచనలు",
      probability: "📊 సంభావ్యత",
      msp: "💰 కనీస మద్దతు ధర (MSP)",
      season: "🌱 ఋతువు",
      inputDetails: "📋 ఇన్పుట్ వివరాలు",
      fertilizerSuggestion: "🧪 ఎరువుల సూచన",
      npk: "🧫 ఎన్‌పికె సిఫారసు",
      predictAgain: "🔁 మళ్ళీ అంచనా వేయండి",
    },
    ta: {
      topSuggestions: "🌾 கணிக்கப்பட்ட பயிர்",
      otherSuggestions: "🌿 மற்ற பயிர் பரிந்துரைகள்",
      probability: "📊 நிகழ்தகவு",
      msp: "💰 குறைந்தபட்ச ஆதரவு விலை (MSP)",
      season: "🌱 பருவம்",
      inputDetails: "📋 உள்ளீட்டு விவரங்கள்",
      fertilizerSuggestion: "🧪 உர பரிந்துரை",
      npk: "🧫 NPK பரிந்துரை",
      predictAgain: "🔁 மீண்டும் கணிக்க",
    },
  };

  const cropTranslations = {
    rice: { hi: "धान", te: "బియ్యం", ta: "நெல்" },
    wheat: { hi: "गेहूं", te: "గోధుమ", ta: "கோதுமை" },
    maize: { hi: "मक्का", te: "మొక్కజొన్న", ta: "மக்காச்சோளம்" },
    barley: { hi: "जौ", te: "యవము", ta: "பார்லி" },
    sugarcane: { hi: "गन्ना", te: "చెరకు", ta: "கரும்பு" },
    cotton: { hi: "कपास", te: "పత్తి", ta: "பருத்தி" },
    soybean: { hi: "सोयाबीन", te: "సోయాబీన్", ta: "சோயாபீன்" },
    jowar: { hi: "ज्वार", te: "జొన్న", ta: "சோளம்" },
    bajra: { hi: "बाजरा", te: "సజ్జలు", ta: "கம்பு" },
    groundnut: { hi: "मूंगफली", te: "వేరుసెనగ", ta: "நிலக்கடலை" },
    bengalgram: { hi: "चना", te: "శనగ", ta: "கொண்டைக்கடலை" },
    urad: { hi: "उड़द", te: "మినుములు", ta: "உளுந்து" },
    moong: { hi: "मूंग", te: "పెసర్లు", ta: "பச்சைப்பயறு" },
    mustard: { hi: "सरसों", te: "ఆవాలు", ta: "கடுகு" },
    onion: { hi: "प्याज़", te: "ఉల్లిపాయ", ta: "வெங்காயம்" },
    potato: { hi: "आलू", te: "బంగాళాదుంప", ta: "உருளைக்கிழங்கு" },
    tomato: { hi: "टमाटर", te: "టమోటా", ta: "தக்காளி" },
    cabbage: { hi: "पत्ता गोभी", te: "కోసు", ta: "முட்டைகோஸ்" },
    cauliflower: { hi: "फूल गोभी", te: "పూసు కోసు", ta: "காலிஃபிளவர்" },
    peas: { hi: "मटर", te: "బాటానీలు", ta: "பட்டாணி" },
    jute: { hi: "जूट", te: "జూట్", ta: "சணல்" },
    tobacco: { hi: "तंबाकू", te: "తంబాకూ", ta: "புகையிலை" },
    pulses: { hi: "दालें", te: "పప్పులు", ta: "பருப்பு வகைகள்" },
    pigeonpeas: { hi: "अरहर", te: "పెసరపప్పు", ta: "துவரை" },
    mango: { hi: "आम", te: "మామిడి", ta: "மாம்பழம்" },
    watermelon: { hi: "तरबूज", te: "పుచ్చకాయ", ta: "தர்பூசணி" },
    papaya: { hi: "पपीता", te: "పపాయి", ta: "பப்பாளி" },
    pomegranate: { hi: "अनार", te: "దానిమ్మ", ta: "மாதுளை" },
  };

  const cropTips = {
    wheat: "🌾 Wheat grows best in well-drained loamy soil under cool, dry climates. Ideal for Rabi season. Irrigate at crown root initiation and flowering stages.",
    rice: "🌾 Rice (Paddy) is best suited for loamy or clay soil with high rainfall. Ideal for Kharif season. Maintain standing water in early growth stages.",
    maize: "🌽 Maize requires fertile, well-drained soil and warm temperatures. Apply nitrogen-rich fertilizers and ensure proper spacing.",
    barley: "🌾 Barley grows best in cool, dry climates and well-drained sandy loam soil. Suitable for Rabi season and requires minimal irrigation.",
    sugarcane: "🍬 Sugarcane is a perennial crop grown in tropical climates. Requires fertile loamy soil and high water supply. Irrigation at regular intervals is key.",
    cotton: "🌱 Cotton thrives in black soil with warm temperatures. Ideal for Kharif season. Avoid waterlogging and manage pests like bollworms.",
    soybean: "🌱 Soybean prefers well-drained loamy soil. Suitable for Kharif season. Phosphorus-rich fertilization enhances nodulation.",
    jowar: "🌾 Jowar (Sorghum) grows well in red or black soil. Drought-resistant and ideal for semi-arid regions. Needs nitrogen early in growth.",
    bajra: "🌾 Bajra (Pearl Millet) is suited for dry climates with sandy soil. Kharif season crop that tolerates drought and poor soil fertility.",
    groundnut: "🥜 Groundnut prefers sandy loam soils with moderate rainfall. Gypsum at pegging stage improves pod development.",
    bengalgram: "🌱 Bengal Gram (Chana) grows best in black or loamy soil with low moisture. Ideal for Rabi season with limited irrigation.",
    urad: "🌱 Urad (Black Gram) prefers well-drained loamy soils. Grown during Kharif, requires moderate rainfall and short growing duration.",
    moong: "🌱 Moong (Green Gram) is a short-duration Kharif crop. Grows in sandy loam soils with moderate rainfall.",
    mustard: "🌿 Mustard grows best in loamy or clay loam soil. Requires cool temperatures and is ideal for Rabi season with minimal water.",
    onion: "🧅 Onion is grown throughout the year. Prefers well-drained sandy loam soil and moderate temperatures.",
    potato: "🥔 Potato prefers cool climates and well-drained loamy soil. Ideal for Rabi season with good irrigation.",
    tomato: "🍅 Tomato grows in all seasons. Requires fertile, well-drained soil and consistent watering. Sensitive to extreme temperatures.",
    cabbage: "🥬 Cabbage is a Rabi crop requiring cool weather. Grows best in sandy or clay loam soil rich in organic matter.",
    cauliflower: "🥦 Cauliflower prefers cool climates with rich, well-drained soil. Best grown in Rabi season with consistent moisture.",
    peas: "🌱 Peas are Rabi crops suited for cool climates and loamy soil. Require moderate irrigation and good drainage.",
    watermelon: "🍉 Watermelon needs warm climate and sandy or loamy soil. Kharif season crop requiring good drainage and mulching.",
  };

  const cropKey = suggestions[0]?.crop?.toLowerCase();
  const tip = cropTips[cropKey] || "This is a recommended crop based on your soil and weather input. Ensure optimal practices for best yield.";

  const cropSeasons = {
    wheat: "Rabi",
    rice: "Kharif",
    maize: "Kharif",
    barley: "Rabi",
    sugarcane: "Perennial",
    cotton: "Kharif",
    soybean: "Kharif",
    jowar: "Kharif",
    bajra: "Kharif",
    groundnut: "Kharif",
    bengalgram: "Rabi",
    urad: "Kharif",
    moong: "Kharif",
    mustard: "Rabi",
    onion: "All Season",
    potato: "Rabi",
    tomato: "All Season",
    cabbage: "Rabi",
    cauliflower: "Rabi",
    peas: "Rabi",
    watermelon: "Kharif",
  };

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

  const getTranslatedName = (crop) => {
    const name = crop.toLowerCase();
    return cropTranslations[name]?.[lang] || crop;
  };

  const t = translations[lang];
  const topCrop = suggestions[0];
  const otherCrops = suggestions.slice(1);

  return (
    <div className="result-container">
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

      <h2 className="section-title">{t.topSuggestions}</h2>
      <div className="card-grid single">
        <div className="crop-card" onClick={() => handleCropClick(topCrop)}>
          <img
            src={`/crops/${topCrop.crop.toLowerCase()}.png`}
            alt={topCrop.crop}
            className="crop-image main-crop-img"
          />
          <div className="crop-header">
            <h4 className="crop-name">{getTranslatedName(topCrop.crop)}</h4>
            <span
              className="season-tag"
              style={{
                backgroundColor: getSeasonColor(
                  cropSeasons[topCrop.crop.toLowerCase()] || "Unknown"
                ),
              }}
            >
              {cropSeasons[topCrop.crop.toLowerCase()] || "?"}
            </span>
          </div>
          <p className="crop-detail">
            {t.probability}: <strong>{topCrop.probability}%</strong>
          </p>
          <p className="crop-detail">
            {t.msp}:{" "}
            {topCrop.msp !== "N/A" ? (
              <strong>₹{topCrop.msp.toLocaleString("en-IN")}</strong>
            ) : (
              "N/A"
            )}
          </p>
          <p className="crop-tip">{tip}</p>
        </div>
      </div>

      {otherCrops.length > 0 && (
        <>
          <h3 className="section-title">{t.otherSuggestions}</h3>
          <div className="card-grid multi">
            {otherCrops.map((item, index) => (
              <div
                key={index}
                className="crop-card"
                onClick={() => handleCropClick(item)}
              >
                <img
                  src={`/crops/${item.crop.toLowerCase()}.png`}
                  alt={item.crop}
                  className="crop-image other-crop-img"
                />
                <div className="crop-header">
                  <h4 className="crop-name">{getTranslatedName(item.crop)}</h4>
                  <span
                    className="season-tag"
                    style={{
                      backgroundColor: getSeasonColor(
                        cropSeasons[item.crop.toLowerCase()] || "Unknown"
                      ),
                    }}
                  >
                    {cropSeasons[item.crop.toLowerCase()] || "?"}
                  </span>
                </div>
                <p className="crop-detail">
                  {t.probability}: <strong>{item.probability}%</strong>
                </p>
                <p className="crop-detail">
                  {t.msp}:{" "}
                  {item.msp !== "N/A" ? (
                    <strong>₹{item.msp.toLocaleString("en-IN")}</strong>
                  ) : (
                    "N/A"
                  )}
                </p>
              </div>
            ))}
          </div>
        </>
      )}

      <h3 className="section-title">{t.inputDetails}</h3>
      <div className="input-grid">
        {Object.entries(input).map(([key, value]) => (
          <div key={key} className="input-card">
            <strong className="input-param">{key.toUpperCase()}</strong>
            <span className="input-value">{value}</span>
          </div>
        ))}
      </div>

      {fertilizer && (
        <>
          <h3 className="section-title">{t.fertilizerSuggestion}</h3>
          <div className="info-box fertilizer-box">{fertilizer}</div>
        </>
      )}

      {npk && (
        <>
          <h3 className="section-title">{t.npk}</h3>
          <div className="info-box npk-box">{npk}</div>
        </>
      )}

      <div className="button-wrapper">
        <button className="btn-primary" onClick={() => navigate("/")}>
          {t.predictAgain}
        </button>
      </div>
    </div>
  );
}

export default ResultPage;