const STYLE_ID_MAIN = "ge-css-fix-style";
const STYLE_ID_SCROLL = "ge-css-fix-scroll";

const CSS_MAIN = `
  .faixa-classificacao {
    margin-top: 40px !important;
  }

  .tabela__pontos {
    margin-bottom: -20px !important;
  }
`;

const CSS_SCROLL = `
  .tabela__pontos {
    overflow: hidden !important;
  }
`;

function hasTargetTables() {
  return (
    document.querySelector(".tabela__pontos, .faixa-classificacao") !== null
  );
}

function injectStyle(id, css) {
  if (document.getElementById(id)) return;
  const style = document.createElement("style");
  style.id = id;
  style.textContent = css;
  document.head.appendChild(style);
}

function removeStyle(id) {
  const style = document.getElementById(id);
  if (style) style.remove();
}

function updateState() {
  chrome.storage.sync.get(
    {
      geCssFixEnabled: true,
      geHideScrollbarEnabled: false,
    },
    ({ geCssFixEnabled, geHideScrollbarEnabled }) => {
      const tablesExist = hasTargetTables();

      if (geCssFixEnabled && tablesExist) {
        injectStyle(STYLE_ID_MAIN, CSS_MAIN);
      } else {
        removeStyle(STYLE_ID_MAIN);
      }

      if (geHideScrollbarEnabled && tablesExist) {
        injectStyle(STYLE_ID_SCROLL, CSS_SCROLL);
      } else {
        removeStyle(STYLE_ID_SCROLL);
      }
    }
  );
}

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "GE_CSS_FIX_STATE_CHANGED") {
    updateState();
  }
});

const observer = new MutationObserver(updateState);
observer.observe(document.documentElement || document.body, {
  childList: true,
  subtree: true,
});

updateState();
