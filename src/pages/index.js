import * as React from "react";
import { withPrefix } from "gatsby";
import Snowfall from "react-snowfall";
import wishlists from "../data/wishlists.json";
import WishCard from "../components/WishCard";
import {
  accessCodeFor,
  visibleWishItems,
} from "../utils";

export default function IndexPage() {
  const [code, setCode] = React.useState("");
  const [current, setCurrent] = React.useState(null);
  const [message, setMessage] = React.useState("");
  const [splashVisible, setSplashVisible] = React.useState(true);
  const [splashLeaving, setSplashLeaving] = React.useState(false);
  const codeInputs = React.useRef([]);

  React.useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const leavingDelay = reducedMotion ? 300 : 1400;
    const removeDelay = reducedMotion ? 550 : 1900;

    document.body.classList.add("splash-open");
    const leaveTimer = window.setTimeout(
      () => setSplashLeaving(true),
      leavingDelay,
    );
    const removeTimer = window.setTimeout(() => {
      setSplashVisible(false);
      document.body.classList.remove("splash-open");
    }, removeDelay);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
      document.body.classList.remove("splash-open");
    };
  }, []);

  function lookupCode(value) {
    const entry = wishlists.find((w) => accessCodeFor(w.codeName) === value);
    if (!entry) {
      setCurrent(null);
      setMessage(
        "No wish list found for that 6-digit code. Check the number and try again.",
      );
      return;
    }
    setMessage("");
    setCurrent(entry);
  }

  function updateCodeDigit(index, value) {
    const digits = value.replace(/[^0-9]/g, "");
    if (!digits) {
      if (value === "") {
        setCode(code.slice(0, index) + code.slice(index + 1));
        setCurrent(null);
        setMessage("");
      }
      return;
    }

    const nextCode = code.split("");
    digits
      .slice(0, 6 - index)
      .split("")
      .forEach((digit, offset) => {
        nextCode[index + offset] = digit;
      });
    const next = nextCode.join("").slice(0, 6);
    setCode(next);
    setCurrent(null);
    setMessage("");
    if (next.length === 6) lookupCode(next);
    codeInputs.current[Math.min(index + digits.length, 5)]?.focus();
  }

  function pasteCode(e, index) {
    const pasted = e.clipboardData.getData("text").replace(/[^0-9]/g, "");
    if (!pasted) return;

    e.preventDefault();
    updateCodeDigit(index, pasted);
  }

  return (
    <>
      {splashVisible && (
        <div
          className={`splash-screen${splashLeaving ? " splash-screen--leaving" : ""}`}
          role="status"
          aria-label="Loading Gift Exchange Wish List"
        >
          <div className="splash-background" aria-hidden="true" />
          <div className="splash-snowfall" aria-hidden="true">
            <Snowfall
              color="#ffffff"
              opacity={[0.35, 0.65]}
              radius={[1, 2]}
              snowflakeCount={55}
              speed={[0.4, 1]}
              wind={[-0.2, 0.2]}
            />
          </div>
          <div className="splash-content">
            <img
              className="splash-icon"
              src={withPrefix("/icon.svg")}
              alt=""
              width="112"
              height="112"
            />
            <p>Holiday Wish Vault</p>
          </div>
        </div>
      )}
      <div className="background-image-layer" aria-hidden="true" />
      <div className="snowfall-layer" aria-hidden="true">
        <Snowfall
          color="#ffffff"
          opacity={[0.35, 0.65]}
          radius={[1, 2]}
          snowflakeCount={55}
          speed={[0.4, 1]}
          wind={[-0.2, 0.2]}
        />
      </div>

      <main className="wrap">
        <div className="intro">
          <h1>Holiday Wish Vault</h1>
          <h2>As Watson SF</h2>
          <p className="sub">
            Enter the 6-digit code of your Secret Santa recipient to see their
            wish list.
          </p>
        </div>

        <div className="lookup">
          <fieldset className="lookup-code">
            <legend className="sr-only">Enter your 6-digit code</legend>
            <div className="code-inputs">
              {Array.from({ length: 6 }, (_, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    codeInputs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={code[index] || ""}
                  onChange={(e) => updateCodeDigit(index, e.target.value)}
                  onPaste={(e) => pasteCode(e, index)}
                  onKeyDown={(e) => {
                    if (e.key === "Backspace" && !code[index] && index > 0) {
                      codeInputs.current[index - 1]?.focus();
                    } else if (e.key === "ArrowLeft" && index > 0) {
                      codeInputs.current[index - 1]?.focus();
                    } else if (e.key === "ArrowRight" && index < 5) {
                      codeInputs.current[index + 1]?.focus();
                    }
                  }}
                  aria-label={`Digit ${index + 1} of 6`}
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                />
              ))}
            </div>
          </fieldset>
        </div>
        <div className="msg" role="status">
          {message}
        </div>

        {current && (
          <section id="result">
            <header className="print-header">
              <p>Holiday Wish Vault</p>
              <span>As Watson SF · Gift Exchange Wish List</span>
            </header>
            <div className="result-head">
              <div>
                <p>Wish list for</p>
                <h2>{current.codeName}</h2>
              </div>
              <div className="actions">
                <button type="button" onClick={() => window.print()}>
                  Print
                </button>
              </div>
            </div>
            <div className="items">
              {visibleWishItems(current.wishList).map((it, i) => (
                <WishCard key={i} item={it} index={i} />
              ))}
            </div>
            <footer className="print-footer">
              Holiday Wish Vault <span aria-hidden="true">·</span> As Watson SF
            </footer>
          </section>
        )}
      </main>
    </>
  );
}

export const Head = () => (
  <>
    <meta name="robots" content="noindex, nofollow" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, viewport-fit=cover"
    />
    <meta name="theme-color" content="#059898" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <meta
      name="description"
      content="Enter a private 6-digit code to view a gift exchange wish list."
    />
    <title>Gift Exchange Wish List</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Figtree:wght@400;600&display=swap"
    />
  </>
);
