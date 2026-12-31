"use client";

import { motion } from "framer-motion";
import {
  PiArrowUpRightLight,
  PiBrainLight,
  PiCodeLight,
  PiEyeLight,
  PiFilesLight,
  PiFingerprintLight,
  PiGlobeHemisphereWestLight,
  PiGraduationCapLight,
  PiHardDrivesLight,
  PiIdentificationBadgeLight,
  PiListChecksLight,
  PiLockKeyLight,
  PiMegaphoneLight,
  PiMagnifyingGlassLight,
  PiUserCircleGearLight,
  PiUsersThreeLight,
} from "react-icons/pi";
import { EASE_OUT, Eyebrow, Lines, Reveal } from "./ui";

/* Every service and pillar listed on auxgens.net. `to` is the matching section on /services. */
const services = [
  { to: "forward-deployed-engineering", icon: PiBrainLight, title: "Forward Deployed AI Engineers", body: "Copilots, agents and automations built inside your teams." },
  { to: "soc-as-a-service", icon: PiEyeLight, title: "SOC as a Service", body: "24/7 monitoring, triage and response with analyst oversight." },
  { to: "cybersecurity", icon: PiLockKeyLight, title: "Cyber Security & Data Privacy", body: "Managed security, threat hunting and DPO as a Service." },
  { to: "vciso", icon: PiUserCircleGearLight, title: "Virtual CISO", body: "Executive security leadership and board reporting on demand." },
  { to: "grc", icon: PiListChecksLight, title: "Governance, Risk & Compliance", body: "ISO 27001, PCI-DSS and SOX programmes, plus BCP / DR." },
  { to: "cybersecurity", icon: PiMagnifyingGlassLight, title: "Threat & Risk Intelligence", body: "Vulnerability management, threat modelling and forensics." },
  { to: "soc-as-a-service", icon: PiHardDrivesLight, title: "Infrastructure Security", body: "SIEM, log management, endpoint and network architecture." },
  { to: "cybersecurity", icon: PiFingerprintLight, title: "Data Protection", body: "Classification, encryption and data loss prevention." },
  { to: "gdpr", icon: PiIdentificationBadgeLight, title: "GDPR Compliance", body: "EU privacy, from data discovery to ongoing maintenance." },
  { to: "ccpa", icon: PiGlobeHemisphereWestLight, title: "CCPA Compliance", body: "Consumer rights, disclosures and gap assessment." },
  { to: "ferpa", icon: PiGraduationCapLight, title: "FERPA Compliance", body: "Student data mapping, access and disclosure workflows." },
  { to: "app-dev", icon: PiCodeLight, title: "Application Development", body: "Secure web and mobile products with DevSecOps built in." },
  { to: "staff-aug", icon: PiUsersThreeLight, title: "Staff Augmentation & Projects", body: "Security professionals and project managers on demand." },
  { to: "", icon: PiMegaphoneLight, title: "Security Culture", body: "Awareness training, phishing simulations and workshops." },
  { to: "grc", icon: PiFilesLight, title: "Documentation & Support", body: "Policies, SOPs and standards that stand up to an audit." },
];

export default function Capabilities() {
  return (
    <section className="ax-section ax-caps" id="capabilities">
      <div className="ax-wrap">
        <div className="ax-section-head">
          <div>
            <div className="ax-section-meta">
              <span className="ax-index">03</span>
              <Eyebrow>Capabilities</Eyebrow>
            </div>
            <h2 className="ax-h2">
              <Lines
                lines={[
                  <>Everything a security</>,
                  <>
                    programme <em>needs.</em>
                  </>,
                ]}
              />
            </h2>
          </div>
          <Reveal delay={0.15} className="ax-section-aside">
            <p className="ax-lead">
              From the SOC to the boardroom to the codebase — one partner, senior practitioners, no
              vendor lock-in.
            </p>
            <a href="/services" className="ax-textlink">
              All services <PiArrowUpRightLight aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <ul className="ax-services">
          {services.map(({ to, icon: Icon, title, body }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.07, ease: EASE_OUT }}
            >
              <a href={to ? `/services#${to}` : "/services"} className="ax-service">
                <span className="ax-bento-ico" aria-hidden="true">
                  <Icon />
                </span>
                <span className="ax-service-copy">
                  <h3>{title}</h3>
                  <p>{body}</p>
                </span>
                <PiArrowUpRightLight className="ax-service-go" aria-hidden="true" />
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
