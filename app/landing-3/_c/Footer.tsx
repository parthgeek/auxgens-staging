import { Mark } from "./Nav";

const cols = [
  {
    h: "Services",
    l: [
      ["SOC as a Service", "/services#soc-as-a-service"],
      ["Virtual CISO", "/services#vciso"],
      ["GRC", "/services#grc"],
      ["Forward Deployed AI", "/services#forward-deployed-engineering"],
      ["Secure app development", "/services#app-dev"],
    ],
  },
  {
    h: "Company",
    l: [
      ["About", "/about-us"],
      ["Contact", "/contact-us"],
      ["Self-assessments", "/questionnaire"],
      ["LinkedIn", "https://www.linkedin.com/company/auxgen"],
    ],
  },
  {
    h: "Legal",
    l: [
      ["Privacy policy", "/privacy-policy"],
      ["Terms of service", "/terms-of-service"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="ax-footer">
      <div className="ax-wrap">
        <div className="ax-footer-top">
          <div className="ax-footer-brand">
            <a href="/landing-3" className="ax-nav-brand" aria-label="Auxgens home">
              <Mark size={36} />
              <span>Auxgens</span>
            </a>
            <p>Securing today for a better tomorrow.</p>
            <a href="mailto:contact@auxgens.net" className="ax-footer-mail">
              contact@auxgens.net
            </a>
          </div>
          {cols.map((c) => (
            <div key={c.h} className="ax-footer-col">
              <p className="ax-mono ax-mono-dark">{c.h}</p>
              <ul>
                {c.l.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="ax-footer-word" aria-hidden="true">
          auxgens
        </div>
        <div className="ax-footer-bottom">
          <span>© {new Date().getFullYear()} Auxgens. All rights reserved.</span>
          <span>Asia · EMEA · United States</span>
        </div>
      </div>
    </footer>
  );
}
