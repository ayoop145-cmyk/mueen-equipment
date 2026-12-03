import React, { useRef, useState } from "react";
import Icon from "../components/Icon";
import "./DonateFormPage.css";

function DonateFormPage({ t, rtl, setActiveTab, onPublish }) {
  const [category, setCategory] = useState("mobility");
  const [condition, setCondition] = useState("new");
  const [transfer, setTransfer] = useState("ownership");
  const [cleaned, setCleaned] = useState(true);
  const [tested, setTested] = useState(true);
  const [photo, setPhoto] = useState("");
  const [itemName, setItemName] = useState("");
  const fileInput = useRef(null);

  const categories = [
    ["mobility", "wheelchair", t.categoryMobility],
    ["monitoring", "heartPulse", t.categoryMonitoring],
    ["beds", "clipboard", t.categoryHospital],
    ["respiratory", "heartPulse", t.categoryRespiratory],
    ["orthopedic", "crutches", t.categoryOrthopedic],
  ];

  function selectPhoto(event) {
    const file = event.target.files?.[0];
    if (file) setPhoto(URL.createObjectURL(file));
  }

  return (
    <div className="donate-form" dir={rtl ? "rtl" : "ltr"}>
      <header className="donate-form-heading">
        <h1>{t.donateFormTitle}</h1>
        <p>{t.donateFormArTitle}</p>
      </header>

      <input ref={fileInput} className="donate-photo-input" type="file" accept="image/*" onChange={selectPhoto} />
      <button className={`donate-photo${photo ? " has-photo" : ""}`} onClick={() => fileInput.current?.click()}>
        {photo
          ? <img src={photo} alt={t.addPhotos} />
          : <><Icon name="heartPulse" size={30} /><span>{t.addPhotos}</span></>}
      </button>

      <label className="donate-field">
        <span>{t.itemName}</span>
        <input type="text" value={itemName} onChange={(event) => setItemName(event.target.value)} placeholder={t.itemNamePlaceholder} />
      </label>

      <div className="donate-field">
        <span>{t.categoryLabel}</span>
        <div className="donate-category-grid">
          {categories.map(([id, icon, label]) => (
            <button key={id} className={category === id ? "selected" : ""} onClick={() => setCategory(id)}>
              <Icon name={icon} size={20} />
              <b>{label}</b>
            </button>
          ))}
        </div>
      </div>

      <div className="donate-field">
        <span>{t.conditionLabel}</span>
        <div className="donate-condition-grid">
          {[
            ["new", t.conditionLikeNew],
            ["good", t.conditionGood],
            ["fair", t.conditionFair],
          ].map(([id, label]) => (
            <button key={id} className={condition === id ? "selected" : ""} onClick={() => setCondition(id)}>{label}</button>
          ))}
        </div>
      </div>

      <div className="donate-field">
        <span>{t.transferLabel}</span>
        <div className="donate-transfer-grid">
          <button className={transfer === "ownership" ? "selected" : ""} onClick={() => setTransfer("ownership")}>
            <Icon name="gift" size={23} />
            <b>{t.directOwnership}</b>
            <small>{t.directOwnershipHelp}</small>
          </button>
          <button className={transfer === "loan" ? "selected" : ""} onClick={() => setTransfer("loan")}>
            <Icon name="clock" size={23} />
            <b>{t.freeLoan}</b>
            <small>{t.freeLoanHelp}</small>
          </button>
        </div>
      </div>

      <label className="donate-field donate-description">
        <span>{t.descriptionLabel}</span>
        <textarea />
      </label>

      <div className="donate-field donate-readiness">
        <span>{t.readinessLabel}</span>
        <button className={cleaned ? "checked" : ""} onClick={() => setCleaned((value) => !value)}>
          <i><Icon name="check" size={12} /></i>
          <span>{t.readyCleaned}</span>
        </button>
        <button className={tested ? "checked" : ""} onClick={() => setTested((value) => !value)}>
          <i><Icon name="check" size={12} /></i>
          <span>{t.readyTested}</span>
        </button>
      </div>

      <button
        className="donate-publish-button"
        onClick={() => {
          const selectedCategory = categories.find(([id]) => id === category);
          onPublish(itemName, category, selectedCategory?.[1] || "medical");
          setActiveTab("requests");
        }}
      >
        {t.publishDonation}
      </button>
    </div>
  );
}

export default DonateFormPage;
