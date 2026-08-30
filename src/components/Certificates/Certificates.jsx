import { useState } from "react";
import { certificatesData } from "../../data/certificatesData";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import Badge from "../common/Badge";
import MediaThumb from "../common/MediaThumb";
import Lightbox from "../common/Lightbox";
import { asset } from "../../utils/assetPath";
import "./Certificates.css";

export default function Certificates() {
  const [lightboxImg, setLightboxImg] = useState(null);
  const openLightbox = (src, alt) => setLightboxImg({ src, alt });

  return (
    <Section id="certificates">
      <SectionHeading command="ls ~/certificates" title="Certificates" />
      <div className="cert-grid">
        {certificatesData.map((cert) => (
          <div className="cert-card" key={cert.id}>
            <MediaThumb
              src={cert.image ? asset(cert.image) : ""}
              alt={`${cert.name} certificate`}
              label={cert.organization}
              onExpand={cert.image ? openLightbox : undefined}
              ratio="4/3"
            />
            <div className="cert-body">
              <span className="cert-name">{cert.name}</span>
              <span className="cert-org mono">{cert.organization}</span>
              <span className="cert-date mono">Issued {cert.issueDate}</span>
              {cert.relatedSkills?.length > 0 && (
                <div className="tag-row cert-tags">
                  {cert.relatedSkills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              )}
              {cert.credentialLink && (
                <a
                  href={cert.credentialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-link mono"
                >
                  View credential ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
      <Lightbox
        src={lightboxImg?.src}
        alt={lightboxImg?.alt}
        onClose={() => setLightboxImg(null)}
      />
    </Section>
  );
}
