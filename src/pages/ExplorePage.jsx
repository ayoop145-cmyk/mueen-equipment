import React from "react";
import Icon from "../components/Icon";
import "./ExplorePage.css";

function ExplorePage({
  t, rtl, visibleEquipment, favorites, favoritesOnly, displayName,
  toggleFavorite, openRequest, setQuery, setCategory, setFavoritesOnly,
}) {
  if (visibleEquipment.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><Icon name={favoritesOnly ? "heart" : "search"} size={27} /></div>
        <h2>{favoritesOnly ? t.noSaved : t.noResults}</h2>
        <p>{favoritesOnly ? t.noSavedHelp : t.noResultsHelp}</p>
        <button onClick={() => { setQuery(""); setCategory("all"); setFavoritesOnly(false); }}>{t.showAll}</button>
      </div>
    );
  }

  return (
    <div className="equipment-grid">
      {visibleEquipment.map((item) => (
        <article className="equipment-card" key={item.id}>
          <div className="product-visual">
            <span className="verified" aria-label={t.verified}><Icon name="check" size={14} /></span>
            <button
              className={`favorite-button${favorites.includes(item.id) ? " is-favorite" : ""}`}
              aria-label={`${favorites.includes(item.id) ? t.unsaveItem : t.saveItem}: ${displayName(item)}`}
              aria-pressed={favorites.includes(item.id)}
              onClick={() => toggleFavorite(item.id)}
            >
              <Icon name="heart" size={18} />
            </button>
            <Icon name={item.icon} size={48} className="product-icon" />
          </div>
          <div className="card-details">
            <h2>{displayName(item)}</h2>
            <p className="arabic-name" dir={rtl ? "rtl" : "ltr"}>{rtl ? item.name : item.arabic}</p>
            <span className="transfer-tag"><span>♙</span><span>{t.freeTransferLine}</span></span>
            <button className="request-button" onClick={() => openRequest(item)}>
              <Icon name="plus" size={15} /> {t.request}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ExplorePage;
