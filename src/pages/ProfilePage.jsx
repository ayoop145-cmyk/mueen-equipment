import React from "react";
import Icon from "../components/Icon";
import "./ProfilePage.css";

function ProfilePage({
  t, rtl, theme, setTheme, setLanguage, profileSection, setProfileSection,
  requestedItems, favorites, setActiveTab, setFavoritesOnly, setIsAuthenticated,
  setAuthMode, requestNotifications, setRequestNotifications, communityUpdates,
  setCommunityUpdates, locationSharing, setLocationSharing, activityStatus,
  setActivityStatus,
}) {
  if (profileSection === "main") {
    return (
      <div className="profile-view">
        <div className="profile-card">
          <div className="profile-avatar">AT</div>
          <div className="profile-info">
            <h2>{t.profileName} <span className="profile-verified"><Icon name="circleCheck" size={16} /></span></h2>
            <p><Icon name="location" size={14} />{t.profileLocation}</p>
          </div>
        </div>
        <div className="profile-stats">
          <button onClick={() => setActiveTab("explore")}><strong>0</strong><span>{t.donatedLabel}</span></button>
          <button onClick={() => setActiveTab("requests")}><strong>{requestedItems.length}</strong><span>{t.requestsLabel}</span></button>
          <button onClick={() => { setFavoritesOnly(true); setActiveTab("explore"); }}><strong>{favorites.length}</strong><span>{t.savedLabel}</span></button>
        </div>
        <div className="profile-menu">
          <button onClick={() => setProfileSection("verification")}><span className="menu-icon"><Icon name="shield" size={20} /></span><span>{t.verification}</span><span className="menu-arrow">‹</span></button>
          <button onClick={() => setProfileSection("notifications")}><span className="menu-icon"><Icon name="bell" size={20} /></span><span>{t.notifications}</span><span className="menu-arrow">‹</span></button>
          <button onClick={() => setProfileSection("settings")}><span className="menu-icon"><Icon name="settings" size={20} /></span><span>{t.settings}</span><span className="menu-arrow">‹</span></button>
          <button className="signout-row" onClick={() => { setIsAuthenticated(false); setAuthMode("login"); }}><span className="menu-icon"><Icon name="logout" size={20} /></span><span>{t.signOut}</span><span className="menu-arrow">‹</span></button>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-subpage">
      <button className="subpage-back" onClick={() => setProfileSection("main")}>‹ <span>{t.profile}</span></button>
      {profileSection === "verification" && (
        <div className="settings-card">
          <div className="settings-hero"><Icon name="shield" size={30} /><div><h2>{t.verification}</h2><p>{t.verificationHelp}</p></div></div>
          <button className="settings-action">{t.idPending}<span>›</span></button>
        </div>
      )}
      {profileSection === "notifications" && (
        <div className="settings-card">
          <h2>{t.notifications}</h2>
          <div className="setting-row"><div><strong>{t.notificationSettings}</strong><p>{t.notificationSettingsHelp}</p></div><button className={`toggle${requestNotifications ? " on" : ""}`} aria-pressed={requestNotifications} onClick={() => setRequestNotifications((value) => !value)}><span /></button></div>
          <div className="setting-row"><div><strong>{t.communityUpdates}</strong><p>{t.communityUpdatesHelp}</p></div><button className={`toggle${communityUpdates ? " on" : ""}`} aria-pressed={communityUpdates} onClick={() => setCommunityUpdates((value) => !value)}><span /></button></div>
        </div>
      )}
      {profileSection === "settings" && (
        <div className="settings-card">
          <h2>{t.settings}</h2>
          <div className="setting-row"><div><strong>{t.darkAppearance}</strong><p>{t.darkAppearanceHelp}</p></div><button className={`toggle${theme === "dark" ? " on" : ""}`} aria-pressed={theme === "dark"} onClick={() => setTheme((value) => value === "dark" ? "light" : "dark")}><span /></button></div>
          <div className="setting-row"><div><strong>{t.locationSettings}</strong><p>{t.locationSettingsHelp}</p></div><button className={`toggle${locationSharing ? " on" : ""}`} aria-pressed={locationSharing} onClick={() => setLocationSharing((value) => !value)}><span /></button></div>
          <div className="setting-row"><div><strong>{t.activityStatus}</strong><p>{t.activityStatusHelp}</p></div><button className={`toggle${activityStatus ? " on" : ""}`} aria-pressed={activityStatus} onClick={() => setActivityStatus((value) => !value)}><span /></button></div>
          <button className="setting-link"><span><strong>{t.accountInfo}</strong><small>{t.accountInfoHelp}</small></span><span>‹</span></button>
          <button className="setting-link"><span><strong>{t.privacy}</strong><small>{t.privacyHelp}</small></span><span>‹</span></button>
          <button className="setting-link" onClick={() => setLanguage((value) => value === "ar" ? "en" : "ar")}><span><strong>{t.languageAndRegion}</strong><small>{t.languageAndRegionHelp}</small></span><span>{rtl ? "EN" : "AR"} ‹</span></button>
          <button className="setting-link"><span><strong>{t.helpCenter}</strong><small>{t.helpCenterHelp}</small></span><span>‹</span></button>
          <button className="setting-link"><span><strong>{t.aboutApp}</strong><small>{t.aboutAppHelp}</small></span><span>‹</span></button>
        </div>
      )}
    </div>
  );
}

export default ProfilePage;
