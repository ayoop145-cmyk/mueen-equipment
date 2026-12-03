import React from "react";
import Icon from "../components/Icon";
import "./AuthPage.css";

function AuthPage({ t, rtl, authMode, setAuthMode, setIsAuthenticated }) {
  const creating = authMode === "create";

  return (
    <main className="auth-phone" dir={rtl ? "rtl" : "ltr"}>
      <div className="auth-brand"><div className="brand-mark"><Icon name="medical" size={23} /></div><strong>{t.brand}</strong></div>
      <div className="auth-card-shell">
        <section className={`auth-card${creating ? " create-mode" : ""}`} key={authMode}>
          <div className="auth-heading">
            <h1>{creating ? t.accountTitle : t.loginTitle}</h1>
            <p>{creating ? t.accountHelp : t.loginHelp}</p>
          </div>
          <form className="auth-form" onSubmit={(event) => { event.preventDefault(); setIsAuthenticated(true); }}>
            {creating && <label><span>{t.fullName}</span><input type="text" placeholder={t.fullName} required /></label>}
            <label><span>{t.identifier}</span><input type="text" placeholder={t.identifier} required /></label>
            {creating && <label><span>{t.password}</span><input type="password" placeholder={t.password} required /></label>}
            {!creating && (
              <label>
                <span>{t.password}</span>
                <div className="password-field"><input type="password" placeholder={t.password} required /><Icon name="eye" size={17} /></div>
              </label>
            )}
            {creating && <label><span>{t.confirmPassword}</span><input type="password" placeholder={t.confirmPassword} required /></label>}
            {!creating && <button type="button" className="forgot-link" onClick={() => alert(t.forgotPassword)}>{t.forgotPassword}</button>}
            <button type="submit" className="auth-submit">{creating ? t.createAccount : t.loginAction}</button>
          </form>
          <div className="auth-divider"><span>{rtl ? "أو" : "or"}</span></div>
          <div className="social-actions">
            <button type="button" onClick={() => setIsAuthenticated(true)}><span className="google-mark">G</span>{t.continueGoogle}</button>
            <button type="button" onClick={() => setIsAuthenticated(true)}><Icon name="facebook" size={19} />{t.continueFacebook}</button>
          </div>
          <p className="auth-switch">
            {creating ? t.alreadyAccount : t.noAccount}
            <button type="button" onClick={() => setAuthMode(creating ? "login" : "create")}>{creating ? t.backLogin : t.createAccount}</button>
          </p>
        </section>
      </div>
    </main>
  );
}

export default AuthPage;
