import React, { useState } from "react";
import Icon from "../components/Icon";
import "./RequestsPage.css";

function RequestsPage({ t, rtl, requestedItems, donatedRequests = [], displayName, onConfirmReceived }) {
  const [confirmedIds, setConfirmedIds] = useState([]);

  const requestItems = donatedRequests.length
    ? donatedRequests
    : requestedItems.length
      ? requestedItems
      : [{
          id: "demo",
          name: "Walking Frame",
          arabic: "مشاية",
          icon: "wheelchair",
        }];

  return (
    <div className="requests-page">
      {requestItems.map((item, index) => (
        <article className="request-card" key={`${item.id}-${index}`}>
          <div className="request-card-main">
            <div className="request-equipment-icon"><Icon name={item.icon || "wheelchair"} size={28} /></div>
            <div className="request-equipment-info">
              <h2>{displayName ? displayName(item) : (rtl ? item.arabic : item.name)}</h2>
              <p>{t.ownerLabel} · {rtl ? "طرابلس" : "Tripoli"}</p>
            </div>
            <span className="request-approved">{t.approvedStatus}</span>
          </div>
          <div className="request-timeline" aria-label="Request status">
            <span className="timeline-step done"><i><Icon name="check" size={14} /></i></span>
            <span className="timeline-line"><i /></span>
            <span className="timeline-step done"><i><Icon name="check" size={14} /></i></span>
            <span className="timeline-line"><i /></span>
            <span className={`timeline-step${confirmedIds.includes(String(item.id)) ? " done" : ""}`}><i><Icon name={confirmedIds.includes(String(item.id)) ? "check" : "truck"} size={15} /></i></span>
          </div>
          <button
            className={`confirm-request-button${confirmedIds.includes(String(item.id)) ? " confirmed" : ""}`}
            onClick={() => {
              if (confirmedIds.includes(String(item.id))) return;
              setConfirmedIds((current) => [...current, String(item.id)]);
              onConfirmReceived?.(item);
            }}
          >
            {confirmedIds.includes(String(item.id)) ? t.done : t.confirmReceived}
          </button>
        </article>
      ))}
    </div>
  );
}

export default RequestsPage;
