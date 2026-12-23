import styles from "./signin.module.scss";

// Fill the available area by cropping the edges at a uniform scale.
export function LockerRoom() {
  return (
    <svg
      className={styles.scenery}
      viewBox="0 0 540 240"
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <defs>
        <g id="cabinet">
          <path fill="var(--locker-rim)" d="M0 0h54v159H0z" />
          <path fill="currentColor" d="M1 2h51v154H1z" />
          <path
            fill="var(--locker-glint)"
            d="M1 2h51v2H1zM1 4h2v151H1zM13 14h27v2H13zM13 19h27v2H13zM13 24h27v2H13z"
          />
          <path fill="var(--locker-shade)" d="M4 6h45v146H4z" />
          <path fill="currentColor" d="M5 7h43v144H5z" />
          <path
            fill="var(--locker-glint)"
            d="M6 7h41v1H6zM13 14h27v2H13zM13 19h27v2H13zM13 24h27v2H13z"
          />
          <path
            fill="var(--locker-rim)"
            d="M13 12h27v2H13zM13 17h27v2H13zM13 22h27v2H13zM13 131h27v2H13zM13 136h27v2H13zM13 141h27v2H13zM39 71h6v17h-6z"
          />
          <path fill="#cbc5df" d="M40 72h4v7h-4zM41 80h2v5h-2z" />
          <path
            fill="var(--locker-shade)"
            d="M0 150h52v6H0zM2 26h3v9H2zM2 119h3v9H2z"
          />
        </g>
        <g id="coin">
          <path
            fill="#713454"
            d="M4 0h10v2h2v2h2v10h-2v2h-2v2H4v-2H2v-2H0V4h2V2h2z"
          />
          <path
            fill="#ffb631"
            d="M4 1h10v2h2v2h1v8h-2v2h-2v1H5v-1H3v-2H1V5h1V3h2z"
          />
          <path
            fill="#fff7b1"
            fillRule="evenodd"
            d="M5 4h2V2h1v2h2V2h1v2h1v1h1v3h-1v1h2v3h-1v1h-2v2h-1v-2H8v2H7v-2H5v-2h1V6H5zM8 6v2h3V6zm0 4v1h4v-1z"
          />
        </g>
        <g id="jersey">
          <path fill="var(--locker-shade)" d="M0 5h32v12h-5v23H5V17H0z" />
          <path
            fill="#ec5687"
            d="M0 6h4V3h5V1h3v3h8V1h3v2h5v3h4v10h-6v21H6V16H0z"
          />
          <path
            fill="#ffadc4"
            d="M0 12h6v2H0zM26 12h6v2h-6zM6 33h20v2H6zM9 1h3v3h8V1h3v5H9z"
          />
          <path fill="#fff7db" d="M10 12h4v12h-3V15h-1zM17 12h4v12h-3V15h-1z" />
        </g>
        <g id="bottle">
          <path fill="#221941" d="M3 0h5v4h2v3h1v18H0V7h1V4h2z" />
          <path fill="#54ddd2" d="M2 6h7v2h1v15H1V8h1z" />
          <path fill="#fff4c2" d="M3 1h5v2H3zM2 8h2v12H2zM1 12h9v4H1z" />
        </g>
      </defs>
      <path fill="var(--locker-wall)" d="M0 0h540v240H0z" />
      <path
        fill="var(--locker-shade)"
        d="M0 0h540v6H0zM0 24h540v2H0zM0 163h540v25H0zM0 200h540v1H0zM0 223h540v1H0zM115 188h2l-25 52h-2zM425 188h2l25 52h-2zM270 188h2v52h-2z"
      />
      {/* Fluorescent lights and a single central window overlooking the stadium. */}
      <path
        fill="var(--locker-rim)"
        d="M52 5h114v10H52zM374 5h114v10H374zM193 36h154v95H193z"
      />
      <path fill="#fff9cf" d="M56 7h106v5H56zM378 7h106v5H378z" />
      <path fill="var(--locker-glint)" d="M50 15h118v3H50zM372 15h118v3H372z" />
      <path fill="var(--locker-blue)" d="M197 40h146v87H197z" />
      <path
        fill="#ffcc72"
        d="M305 55h14v3h4v4h3v14h-3v4h-4v3h-14v-3h-4v-4h-3V62h3v-4h4z"
      />
      <path
        fill="var(--locker-violet)"
        d="M197 96h19V78h19v31h12V88h23v10h14V74h12v31h24V92h23v35H197z"
      />
      <path
        fill="var(--locker-rim)"
        d="M267 38h6v92h-6zM197 83h146v4H197zM188 129h164v6H188z"
      />
      {/* Two banks with individual doors and equipment. */}
      <path
        fill="var(--locker-rim)"
        d="M13 24h168v164H13zM359 24h168v164H359z"
      />
      <use href="#cabinet" x="16" y="26" color="var(--locker-blue)" />
      <use href="#cabinet" x="70" y="26" color="var(--locker-violet)" />
      <use href="#cabinet" x="124" y="26" color="var(--locker-teal)" />
      <use href="#cabinet" x="362" y="26" color="var(--locker-violet)" />
      <use href="#cabinet" x="416" y="26" color="var(--locker-blue)" />
      <use href="#cabinet" x="470" y="26" color="var(--locker-teal)" />
      <use href="#coin" x="88" y="81" />
      <path fill="#ffe681" d="M146 108h9l-6 10h6l-15 17 6-13h-7z" />
      {/* An open locker with a hanging jersey and folded towels. */}
      <path fill="var(--locker-rim)" d="M418 28h50v152h-50z" />
      <path fill="var(--locker-shade)" d="M422 31h42v143h-42z" />
      <path
        fill="#b8bcd6"
        d="M422 50h42v3h-42zM442 53h2v9h-2zM422 158h42v3h-42z"
      />
      <use href="#jersey" x="427" y="61" />
      <path fill="#5ad2bf" d="M426 149h34v9h-34z" />
      <path fill="#fff7db" d="M429 142h29v7h-29z" />
      {/* A single slatted bench and gym bag. */}
      <path fill="var(--locker-shade)" d="M55 214h430v8H55z" />
      <path
        fill="var(--locker-rim)"
        d="M64 190h10v28H64zM466 190h10v28h-10zM265 190h10v28h-10zM43 181h454v15H43z"
      />
      <path fill="var(--locker-wood)" d="M45 182h450v10H45z" />
      <path fill="#ffdaa1" d="M45 182h450v2H45z" />
      <path fill="#793b4d" d="M45 187h450v1H45z" />
      <use href="#bottle" x="130" y="157" />
      <path fill="#252141" d="M390 181v-20h6v-5h13v-9h22v9h12v5h6v20z" />
      <path fill="var(--locker-blue)" d="M413 151h14v5h-14z" />
      <path fill="#dc5376" d="M393 163h5v-4h43v4h5v15h-53z" />
      <path
        fill="#ffcca9"
        d="M404 159h4v19h-4zM431 159h4v19h-4zM414 166h11v3h-11z"
      />
    </svg>
  );
}
