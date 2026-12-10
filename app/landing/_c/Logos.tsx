const brands = [
  { id: "dell", name: "Dell", src: "/dell.png" },
  { id: "rsa", name: "RSA", src: "/rsa.png" },
  { id: "versa", name: "Versa Networks", src: "/versa-logo-color.svg" },
  { id: "ssrvm", name: "SSRVM", src: "/ssrvm.avif" },
  { id: "ibs", name: "IBSFINtech", src: "/ibs-new.png" },
  { id: "seceon", name: "Seceon", src: "/seceon.png" },
  { id: "docq", name: "DocQ", src: "/docq2.png" },
  { id: "virtusa", name: "Virtusa", src: "/virtusa.png" },
  { id: "boi", name: "Bank of India", src: "/bank%20of%20india.png" },
];

export default function Logos() {
  return (
    <section className="ax-logos" aria-label="Trusted by">
      <div className="ax-wrap ax-logos-head">
        <p className="ax-mono">Trusted by enterprises, banks &amp; technology leaders</p>
        <span className="ax-logos-rule" aria-hidden="true" />
      </div>
      <div className="ax-logos-mask">
        <div className="ax-logos-track">
          {[0, 1].map((g) => (
            <div className="ax-logos-group" key={g} aria-hidden={g === 1 || undefined}>
              {brands.map((b) => (
                <span className={`ax-logo ax-logo-${b.id}`} key={`${b.id}-${g}`}>
                  <img src={b.src} alt={g === 0 ? b.name : ""} loading="lazy" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
