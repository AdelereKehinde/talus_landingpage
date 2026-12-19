"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

const imageSources = {
  marble:
    "https://images.openai.com/static-rsc-4/53OS3hN7vhv3WFlYSuwDSufcihlb7s8_k0d_uTNjywa_qjyIUNDOPFVRqyIRW4brO_0nifqOrWOAJE_zdCjS4F0Cb6w37jBAZqHR6JVKQtEx2UFSvCZZh2QY9Qwv6rzJ9G4hhMdlZHNyb9GQxzQ3_amy4szpUWdT6X-6Bb74auM?purpose=inline",
  quartzite:
    "https://images.openai.com/static-rsc-4/E9XETDEHw-27UWDr9Si-wgSjDQ6eN1YQCac4nRcFX9030iphQk4m8nEjhW6cgL-MEpPWql0LT0au_Z9U9L2mHtTMoS1_bhKpxPkNLxgMGh-3oHUCWKpkzpEsWeTsnKY5TFAvj3BhaJXIi18nBZv5vRGGoBv6zkg0wtKEUyDFOR0?purpose=inline",
  architecture:
    "https://images.openai.com/static-rsc-4/G1LFKiR-72rnoObzrvA46Vu_yHhjvu6pcDMzk4H0OoVnhdeA4f0kMaj0ek5XXWrfP8d_1ET2EK_BqrAY908tIbmzMtPdM5plqRNhjiRCVYsMW4AjqH_JQu1z4beYLsqWGW1sG1jy1VuVYtMpVyxMMJtoG-B73oLjq8HRZC3OQxc?purpose=inline",
};

const capabilities = [
  ["Architectural Stone Sourcing", "Identify and evaluate suitable domestic and international stone sourcing options, suppliers, availability, and commercial considerations in line with each project’s architectural intent and requirements."],
  ["Material Selection & Specifications", "Coordinate material selection, samples, finishes, dimensions, technical information, and specification reviews to help align stone choices with project requirements."],
  ["Fabrication Coordination", "Coordinate approved cutting, sizing, edge profiles, detailing, and custom fabrication requirements with suitable independent manufacturing providers."],
  ["International Logistics", "Coordinate domestic and international transportation planning, shipping arrangements, relevant documentation, and delivery scheduling with independent logistics providers."],
  ["Project & Supplier Coordination", "Support clear communication between the client and relevant material suppliers, fabrication providers, and logistics partners throughout the procurement process."],
  ["Commercial Alignment", "Coordinate commercial quotations, quantities, procurement terms, specification requirements, and delivery alignment for client review and approval."],
];

const materials = [
  ["Distinctive surfaces", "Marble", "Calacatta and other premium marble varieties for refined architectural and interior applications.", imageSources.marble, "Light natural marble surface in an architectural interior"],
  ["Expressive geology", "Exotic & Crystalline Quartzites", "Distinctive natural patterns and material character for considered architectural selections.", imageSources.quartzite, "Natural stone and quartzite-inspired interior finishes"],
  ["Performance-led", "Commercial-Grade Granite", "Granite options assessed for the functional and aesthetic requirements of each project.", imageSources.architecture, "Modern architectural space with stone finishes"],
  ["Project-specific", "Limestone", "Limestone options evaluated against each project’s design, technical, and procurement requirements.", imageSources.marble, "Limestone-inspired architectural material detailing"],
  ["Softly textured", "Travertine", "Travertine selections considered for project-specific finishes, dimensions, and intended applications.", imageSources.quartzite, "Travertine-inspired natural stone interior finishes"],
  ["Distinctive detailing", "Specialty Architectural Stone", "Specialty natural stone options assessed against each project’s specifications and commercial requirements.", imageSources.architecture, "Specialty architectural stone in a modern interior"],
];

const procurementProcess = [
  ["Initial Project Inquiry", "Share the development overview, anticipated material requirements, estimated quantities, procurement stage, and relevant deadlines."],
  ["Project Review & Qualification", "We review project scale, specifications, procurement timeline, and delivery requirements, clarifying outstanding information with the designated contact."],
  ["Material Sourcing & Availability", "Coordinate with relevant sourcing partners to identify suitable stone options, availability, dimensions, finishes, sourcing locations, and preliminary commercial considerations."],
  ["Specification & Commercial Alignment", "Review selections, quantities, fabrication requirements, pricing, procurement terms, lead times, and delivery expectations. Procurement proceeds subject to client approval and agreed terms."],
  ["Fabrication & Production Coordination", "Following approval and authorization, coordinate applicable cutting, finishing, edge detailing, custom fabrication, and shipment preparation with manufacturing partners."],
  ["Shipping & Delivery Coordination", "Coordinate shipment planning, transportation requirements, documentation, delivery scheduling, and receiving arrangements with relevant providers."],
  ["Delivery & Project Handoff", "Coordinate delivery to the designated project location or agreed receiving facility. Installation remains the responsibility of the independent contractor engaged for the project."],
];

const concepts = [
  ["Hospitality", "Luxury Hospitality", "Conceptual exploration of premium stone applications within hospitality environments, including flooring, wall surfaces, and architectural detailing.", imageSources.quartzite, "Conceptual luxury hospitality interior"],
  ["Commercial", "Commercial Architecture", "Conceptual application of natural stone within large-scale commercial architectural environments.", imageSources.architecture, "Conceptual commercial architecture"],
  ["Custom fabrication", "Custom Stone Fabrication", "Conceptual exploration of custom-cut stone, precision detailing, and specialty fabrication applications.", imageSources.marble, "Conceptual custom stone interior detailing"],
];

const steps = [
  "Company & contact",
  "Project information",
  "Material requirements",
  "Procurement timeline",
  "Supporting documentation",
  "Additional information",
];

const apiBase = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

const dataKeys = [
  "company", "name", "role", "email", "phone", "website",
  "project", "projectType", "city", "region", "country",
  "description", "material", "quantity", "specifications",
  "fabrication", "stage", "awardDate", "bidDate", "deliveryDate",
  "schedule", "additional", "consent",
] as const;

const allowedFileExtensions = ["pdf", "doc", "docx", "xls", "xlsx", "jpg", "jpeg", "png", "dwg", "dxf"];
const maxFileSize = 25 * 1024 * 1024;

type InquiryApiResponse = {
  inquiry_id?: string;
  detail?:
    | string
    | { stored?: boolean; inquiry_id?: string }
    | Array<{ msg?: string }>;
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const idempotencyKeyRef = useRef("");

  function validateCurrentStep() {
    const activeStep = formRef.current?.querySelector<HTMLElement>(
      `[data-step="${step}"]`,
    );
    if (!activeStep) return false;
    const controls = Array.from(
      activeStep.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
        "input, select, textarea",
      ),
    );
    for (const control of controls) {
      if (!control.checkValidity()) {
        control.reportValidity();
        return false;
      }
    }
    return true;
  }

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    if (sending) {
      event.preventDefault();
      return;
    }
    event.preventDefault();
    if (!validateCurrentStep()) return;
    if (!apiBase) {
      setMessage("The inquiry service is not configured yet. Please use the contact email below.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const fileList = formData
      .getAll("documents")
      .filter((entry): entry is File => entry instanceof File && entry.size > 0);

    if (fileList.length > 10) {
      setMessage("You can attach up to 10 files.");
      return;
    }

    for (const file of fileList) {
      const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
      if (!allowedFileExtensions.includes(extension)) {
        setMessage(`The file "${file.name}" has an unsupported extension. Allowed extensions: ${allowedFileExtensions.join(", ")}.`);
        return;
      }
      if (file.size > maxFileSize) {
        setMessage(`The file "${file.name}" exceeds the 25 MB limit.`);
        return;
      }
    }

    const consentControl = event.currentTarget.elements.namedItem("consent");
    if (!(consentControl instanceof HTMLInputElement) || !consentControl.checked) {
      setMessage("Please provide consent before submitting the inquiry.");
      return;
    }

    const data = Object.fromEntries(
      dataKeys.map((key) => [key, key === "consent" ? "on" : String(formData.get(key) ?? "")]),
    ) as Record<(typeof dataKeys)[number], string>;

    for (const key of dataKeys) {
      data[key] = typeof data[key] === "string" ? data[key].trim() : "";
    }
    data.consent = "on";

    const requiredKeys = ["company", "name", "role", "email", "project", "projectType", "city", "country", "material", "stage", "consent"] as const;
    const missingRequired = requiredKeys.find((key) => key !== "consent" && data[key].length === 0);
    if (missingRequired) {
      setMessage(`Please complete the required ${missingRequired} field.`);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 320) {
      setMessage("Please enter a valid business email.");
      return;
    }

    for (const key of dataKeys) {
      if (data[key].length > 4000 || ((key === "company" || key === "name" || key === "project") && data[key].length > 200)) {
        setMessage(`The ${key} field is too long.`);
        return;
      }
    }

    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current = crypto.randomUUID();
    }

    setSending(true);
    console.info("[inquiry] apiBase =", apiBase);
    setMessage("");
    setReference("");

    try {
      const uploadKeys: string[] = [];

      for (const file of fileList) {
        const presignResponse = await fetch(`${apiBase}/api/uploads/presign`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ file_name: file.name, size: file.size }),
        });

        let presign: {
          upload_url?: string;
          object_key?: string;
          content_type?: string;
          detail?: unknown;
        };
        try {
          presign = await presignResponse.json();
        } catch {
          presign = {};
        }

        if (!presignResponse.ok) {
          console.error("[inquiry] presign failed", {
            status: presignResponse.status,
            body: presign,
          });
          if (typeof presign.detail === "string") throw new Error(presign.detail);
          throw new Error("A document could not be prepared for secure upload.");
        }
        if (!presign.upload_url || !presign.object_key || !presign.content_type) {
          throw new Error("The upload service returned an incomplete response.");
        }

        let uploadResponse: Response;
        try {
          uploadResponse = await fetch(presign.upload_url, {
            method: "PUT",
            headers: { "Content-Type": presign.content_type },
            body: file,
          });
        } catch (error) {
          if (error instanceof TypeError) {
            console.error("[inquiry] upload request failed", {
              error,
              host: new URL(presign.upload_url).host,
            });
            throw new Error("The file upload was blocked by the browser. The storage bucket CORS settings must allow this site's origin, the PUT method and the Content-Type header.");
          }
          throw error;
        }
        if (!uploadResponse.ok) {
          const responseText = await uploadResponse.text();
          console.error("[inquiry] upload failed", {
            status: uploadResponse.status,
            body: responseText,
          });
          throw new Error(`Document upload failed (HTTP ${uploadResponse.status}).`);
        }
        uploadKeys.push(presign.object_key);
      }

      const requestBody = JSON.stringify({
        idempotency_key: idempotencyKeyRef.current,
        data,
        upload_keys: uploadKeys,
      });
      console.info("[inquiry] request body =", requestBody);

      let response: Response;
      try {
        response = await fetch(`${apiBase}/api/inquiries`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: requestBody,
        });
      } catch (error) {
        if (error instanceof TypeError) {
          console.error("[inquiry] request failed", { error, apiBase });
          throw new Error("Could not reach the inquiry service. Check NEXT_PUBLIC_API_URL and that this site's origin is allowed by the backend CORS settings.");
        }
        throw error;
      }

      let result: InquiryApiResponse = {};
      try {
        result = await response.json() as InquiryApiResponse;
      } catch {
        result = {};
      }

      if (response.status === 201) {
        setReference(result.inquiry_id ?? "");
        setMessage("Thank you. Your project inquiry has been received.");
        formRef.current?.reset();
        idempotencyKeyRef.current = "";
        setStep(0);
        return;
      }

      if (
        response.status === 502
        && typeof result.detail === "object"
        && !Array.isArray(result.detail)
        && result.detail.stored === true
        && result.detail.inquiry_id
      ) {
        setReference(result.detail.inquiry_id);
        setMessage("Thank you. Your project inquiry has been received.");
        formRef.current?.reset();
        idempotencyKeyRef.current = "";
        setStep(0);
        return;
      }

      if (response.status === 422 && Array.isArray(result.detail) && result.detail.length > 0) {
        setMessage(typeof result.detail[0].msg === "string" ? result.detail[0].msg : "The inquiry could not be validated.");
        return;
      }

      if (typeof result.detail === "string") {
        console.error("[inquiry] request failed", {
          status: response.status,
          body: result,
        });
        setMessage(result.detail);
        return;
      }

      console.error("[inquiry] request failed", {
        status: response.status,
        body: result,
      });
      setMessage("The inquiry could not be submitted. Please try again.");
    } catch (error) {
      if (error instanceof TypeError) {
        setMessage("Could not reach the server. Please try again.");
      } else {
        setMessage(error instanceof Error ? error.message : "The inquiry could not be submitted. Please try again.");
      }
    } finally {
      setSending(false);
    }
  }

  function continueForm() {
    if (!validateCurrentStep()) return;
    if (step < steps.length - 1) {
      setStep((current) => current + 1);
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      formRef.current?.requestSubmit();
    }
  }

  return (
    <>
      <header>
        <div className="wrap nav">
          <a className="brand" href="#top" aria-label="Talus and Arch home">
  <img src="/talus.png" alt="Talus & Arch logo" width={34} height={34} style={{ objectFit: "contain" }} />
  <span><span className="brand-name">TALUS &amp; ARCH</span><span className="brand-sub">STONE ATELIER</span></span>
</a>
          <button className="menu-btn" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
          <nav className={`navlinks${menuOpen ? " open" : ""}`} aria-label="Main navigation">
            <a href="#capabilities" onClick={() => setMenuOpen(false)}>Capabilities</a>
            <a href="#materials" onClick={() => setMenuOpen(false)}>Materials</a>
            <a href="#process" onClick={() => setMenuOpen(false)}>Process</a>
            <a href="#concepts" onClick={() => setMenuOpen(false)}>Concepts</a>
            <a className="nav-cta" href="#inquiry" onClick={() => setMenuOpen(false)}>Submit an inquiry <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <Image
            className="hero-image"
            src={imageSources.architecture}
            alt="Modern architectural space with natural stone finishes"
            fill
            priority
            sizes="100vw"
          />
          <div className="hero-shade" />
          <div className="wrap hero-wrap">
            <div className="hero-content">
              <div className="eyebrow">TALUS &amp; ARCH — STONE ATELIER</div>
              <h1>Architectural Stone<br /><em>Sourcing &amp; Procurement</em></h1>
              <p className="hero-copy">Talus &amp; Arch provides natural stone sourcing and procurement coordination for commercial, hospitality, architectural, and luxury residential developments. From identifying suitable materials and sourcing options to coordinating fabrication arrangements and delivery logistics, we bring the moving parts of stone procurement together through one point of coordination.</p>
              <div className="hero-actions"><a className="btn" href="#inquiry">Discuss your project <span className="arrow">↗</span></a><a className="btn btn-outline" href="#materials">Explore materials <span className="arrow">↓</span></a></div>
              <div className="hero-meta">
                <div className="meta-item"><strong>Domestic &amp; international</strong><span>Sourcing options</span></div>
                <div className="meta-item"><strong>01 point</strong><span>Of commercial coordination</span></div>
                <div className="meta-item"><strong>Source to site</strong><span>Procurement coordination</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="intro">
          <div className="wrap intro-grid">
            <div><div className="eyebrow">The Talus &amp; Arch approach</div><h2>A more considered approach to <span className="serif">stone procurement.</span></h2></div>
            <div className="intro-copy">Talus &amp; Arch identifies and evaluates domestic and international natural stone sourcing options for commercial, hospitality, architectural, and luxury residential developments. We coordinate material selection, supplier quotations, specification reviews, fabrication arrangements, and delivery planning with appropriate independent providers. <strong>Our role is to bring the moving parts of stone procurement together through one point of coordination, without representing ourselves as the owner of quarries, factories, or logistics companies.</strong></div>
          </div>
        </section>

        <section className="section capabilities" id="capabilities">
          <div className="wrap">
            <SectionHead eyebrow="01 / Capabilities" title="What we coordinate." description="From identifying suitable materials to aligning fabrication requirements and delivery expectations, each engagement is evaluated against the project's actual scope." />
            <div className="cap-grid">{capabilities.map(([title, copy], index) => <article className="cap-card" key={title}><div className="cap-num">{String(index + 1).padStart(2, "0")}</div><h3>{title}</h3><p>{copy}</p></article>)}</div>
          </div>
        </section>

        <section className="section materials-section" id="materials">
          <div className="wrap">
            <SectionHead eyebrow="02 / Material focus" title="Natural stone, selected for the project." description="Material availability, fabrication capabilities, and procurement terms are evaluated individually against the project's specifications and commercial requirements." />
            <div className="material-grid">{materials.map(([eyebrow, title, copy, image, alt], index) => <article className="material-card" key={title}>
              <Image src={image} alt={alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
              <div className="material-info"><small>{String(index + 1).padStart(2, "0")} / {eyebrow}</small><h3>{title}</h3><p>{copy}</p></div>
            </article>)}</div>
            <div className="material-note">Material imagery is illustrative. Specific stone varieties, finishes, dimensions, and availability are confirmed on a project-specific basis.</div>
          </div>
        </section>

        <section className="section process-section" id="process">
          <div className="wrap">
            <SectionHead eyebrow="03 / The procurement process" title="From project inquiry to material delivery." description="A structured sequence designed to maintain clarity, coordination, and accountability throughout the material supply process." />
            <div className="process-list">{procurementProcess.map(([title, copy], index) => <article className="process-row" key={title}><div className="process-number">{String(index + 1).padStart(2, "0")}</div><h3>{title}</h3><p>{copy}</p></article>)}</div>
          </div>
        </section>

        <section className="section concepts" id="concepts">
          <div className="wrap">
            <SectionHead eyebrow="04 / Architectural material concepts" title="Exploring the possibilities of natural stone." description="A visual exploration of architectural applications, material combinations, and custom stone design concepts relevant to the projects Talus & Arch aims to support." />
            <div className="concept-grid">{concepts.map(([eyebrow, title, copy, image, alt], index) => <article className="concept-card" key={title}>
              <div className="concept-image"><Image src={image} alt={alt} fill sizes="(max-width: 700px) 100vw, 33vw" /><span className="concept-label">Illustrative concept</span></div>
              <div className="concept-body"><small>{String(index + 1).padStart(2, "0")} / {eyebrow}</small><h3>{title}</h3><p>{copy}</p></div>
            </article>)}</div>
            <p className="concept-disclaimer">The supplied architectural visuals are presented as illustrative concept designs and visualizations. They are not representations of commissioned Talus &amp; Arch projects, completed installations, or verified client engagements. Actual material selections, fabrication requirements, and project outcomes are determined by each project&apos;s specifications.</p>
          </div>
        </section>

        <section className="section qualification" id="qualification">
          <div className="wrap">
            <SectionHead eyebrow="05 / Project qualification" title="Built around projects with meaningful scope." description="Our procurement approach is structured for commercial and architectural requirements where material sourcing, fabrication planning, and logistics need to work together." />
            <div className="qual-box"><div><h3>Focused on substantial commercial and architectural projects.</h3><p>Our primary focus is commercial and architectural projects, typically beginning at approximately 5,000 square feet. Opportunities are evaluated individually based on material requirements, project scope, procurement feasibility, and commercial considerations.</p></div></div>
          </div>
        </section>

        <section className="installation">
          <div className="wrap install-grid">
            <div><div className="eyebrow">06 / Installation &amp; project execution</div><h2>Procurement coordinated.<br />Installation independently performed.</h2></div>
            <div className="install-copy"><p><strong>Installation is not performed by Talus &amp; Arch.</strong> All on-site installation, setting, placement, and associated construction work is performed by independent installation contractors engaged separately by the client or project management team.</p><p>Where appropriate, Talus &amp; Arch may assist in coordinating communication regarding material specifications and delivery requirements with the designated installation contractor. Installation services, labor, scheduling, workmanship, site preparation, and installation-related warranties remain the responsibility of the independently contracted installation provider.</p><p>Our responsibility is centered on coordinating procurement and delivery of the specified stone materials in accordance with the agreed project scope and commercial terms. Supplier quotations are presented to the client for review and approval before proceeding.</p><p>Under the supplier-direct model, the client contracts with and pays the selected supplier directly, unless otherwise agreed in writing. Any alternative commercial arrangement must be expressly documented between the relevant parties.</p></div>
          </div>
        </section>

        <section className="section inquiry" id="inquiry">
          <div className="wrap inquiry-grid">
            <aside className="inquiry-aside"><div className="eyebrow">07 / Project sourcing inquiry</div><h2>Tell us about your project.</h2><p>Whether you are planning a development or preparing to procure materials for an active project, share the details below so we can review your requirements and determine appropriate next steps.</p><div className="aside-note">Talus &amp; Arch primarily supports opportunities beginning at approximately 5,000 sq. ft. Projects are evaluated individually.</div><p><strong>Every project begins with a closer look.</strong><br />Please allow several business days for an initial review and response. More detailed assessments may require additional information or partner coordination.</p></aside>
            <div className="form-shell">
              <div className="progress-top"><span>Step {String(step + 1).padStart(2, "0")} — {steps[step]}</span><span>{String(step + 1).padStart(2, "0")} / 06</span></div>
              <div className="progress" role="progressbar" aria-label="Inquiry form progress" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={6}><span style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div>
              <form ref={formRef} noValidate onSubmit={(event) => { if (step < steps.length - 1) { event.preventDefault(); continueForm(); } else { void submitInquiry(event); } }} encType="multipart/form-data">
                <div className={`form-step${step === 0 ? " active" : ""}`} data-step="0">
                  <h3>Company &amp; project contact</h3><div className="fields">
                    <Field label="Company / organization *"><input required name="company" placeholder="Company name" autoComplete="organization" /></Field>
                    <Field label="Your name *"><input required name="name" placeholder="Full name" autoComplete="name" /></Field>
                    <Field label="Your position / role *"><select required name="role" defaultValue=""><option value="">Select role</option><option>Owner / Developer</option><option>General Contractor</option><option>Project Manager</option><option>Procurement Director / Purchasing Manager</option><option>Architect / Designer</option><option>Construction Manager</option><option>Purchasing Agent</option><option>Other</option></select></Field>
                    <Field label="Business email *"><input required type="email" name="email" placeholder="name@company.com" autoComplete="email" /></Field>
                    <Field label="Direct phone number"><input name="phone" placeholder="+1 ..." autoComplete="tel" /></Field>
                    <Field label="Company website"><input name="website" type="url" placeholder="https://" /></Field>
                  </div>
                </div>
                <div className={`form-step${step === 1 ? " active" : ""}`} data-step="1">
                  <h3>Project information</h3><div className="fields">
                    <Field label="Project name *"><input required name="project" placeholder="Project name" /></Field>
                    <Field label="Project type *"><select required name="projectType" defaultValue=""><option value="">Select project type</option><option>Commercial Development</option><option>Hospitality / Hotel</option><option>Multifamily Residential</option><option>Luxury Residential</option><option>Retail / Mixed-Use</option><option>Institutional / Public Development</option><option>Architectural / Specialty Project</option><option>Other</option></select></Field>
                    <Field label="City *"><input required name="city" placeholder="City" autoComplete="address-level2" /></Field>
                    <Field label="State / region"><input name="region" placeholder="State or region" /></Field>
                    <Field label="Country *"><input required name="country" placeholder="Country" autoComplete="country-name" /></Field>
                    <Field label="Brief project description" full><textarea name="description" placeholder="Tell us about the development and where natural stone will be incorporated." /></Field>
                  </div>
                </div>
                <div className={`form-step${step === 2 ? " active" : ""}`} data-step="2">
                  <h3>Material requirements</h3><div className="fields">
                    <Field label="Primary material interest *"><select required name="material" defaultValue=""><option value="">Select material</option><option>Marble</option><option>Quartzite</option><option>Granite</option><option>Limestone</option><option>Travertine</option><option>Specialty Architectural Stone</option><option>Other Natural Stone</option><option>Multiple Material Types</option><option>Undetermined / Seeking Recommendations</option></select></Field>
                    <Field label="Estimated quantity"><input name="quantity" placeholder="e.g. 8,000 sq. ft. / 120 slabs" /></Field>
                    <Field label="Required material specifications" full><textarea name="specifications" placeholder="Stone varieties, finishes, thicknesses, dimensions, color preferences, or technical requirements." /></Field>
                    <Field label="Fabrication requirements" full><select name="fabrication" defaultValue=""><option value="">Select if known</option><option>Standard Cut-to-Size</option><option>Custom Dimensions</option><option>Waterjet / CNC Fabrication</option><option>Specialty Edge Profiles</option><option>Multiple Fabrication Requirements</option><option>Not Yet Determined</option></select></Field>
                  </div>
                </div>
                <div className={`form-step${step === 3 ? " active" : ""}`} data-step="3">
                  <h3>Procurement status &amp; timeline</h3><div className="fields">
                    <Field label="Current procurement stage *" full><select required name="stage" defaultValue=""><option value="">Select current stage</option><option>Early Planning / Concept Development</option><option>Material Research &amp; Budgeting</option><option>Design &amp; Specification Development</option><option>Preparing for Bid / Tender</option><option>Currently Accepting Supplier Proposals</option><option>Vendor Selection / Procurement Review</option><option>Ready for Purchase / Contract Award</option><option>Existing Project Requiring Additional Material</option></select></Field>
                    <Field label="Anticipated procurement / award date"><input type="date" name="awardDate" /></Field>
                    <Field label="Bid / proposal deadline"><input type="date" name="bidDate" /></Field>
                    <Field label="Required material delivery date"><input type="date" name="deliveryDate" /></Field>
                    <Field label="Construction / installation schedule"><input name="schedule" placeholder="e.g. phased delivery, Q3 2027" /></Field>
                  </div>
                </div>
                <div className={`form-step${step === 4 ? " active" : ""}`} data-step="4">
                  <h3>Supporting documentation</h3><div className="fields">
                    <Field label="Attach project documents" full><input type="file" name="documents" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.dwg,.dxf" /><span className="field-help">PDF, Office documents, images, DWG or DXF; up to 25 MB per file, maximum 10 files.</span></Field>
                    <Field label="Examples of useful documents" full><textarea readOnly value="Architectural drawings, stone schedules, material specifications, quantity takeoffs, finish schedules, bid documents, project renderings, or scope of work." /></Field>
                  </div>
                  <p className="form-fine">Files are sent directly to private document storage using short-lived upload links. Only files attached to a submitted inquiry are retained.</p>
                </div>
                <div className={`form-step${step === 5 ? " active" : ""}`} data-step="5">
                  <h3>Additional information</h3><div className="fields">
                    <Field label="Anything else we should know?" full><textarea name="additional" placeholder="Share any other sourcing expectations, procurement requirements, or delivery considerations." /></Field>
                    <div className="field full consent-field"><label><input required type="checkbox" name="consent" /> I authorize Talus &amp; Arch to review this information and contact me regarding this project.</label></div>
                  </div>
                  <p className="form-fine">Submitting an inquiry does not constitute a procurement commitment, material reservation, quotation, or guarantee of availability.</p>
                </div>
                <div className="form-nav">
                  <button className="btn btn-light" type="button" onClick={() => { setStep((current) => Math.max(current - 1, 0)); setMessage(""); }} disabled={step === 0 || sending}>← Back</button>
                  {step < steps.length - 1 ? <button className="btn btn-dark" type="button" onClick={continueForm}>Continue →</button> : <button className="btn btn-dark" type="button" onClick={continueForm} disabled={sending}>{sending ? "Submitting…" : "Submit inquiry ↗"}</button>}
                </div>
                {message && <div className={`form-message${reference ? " form-message-success" : ""}`} role="status" aria-live="polite">{message}{reference && <span>Reference: {reference}</span>}</div>}
              </form>
              <p className="form-fine">Initial response timing may vary depending on project complexity and inquiry volume. Please allow several business days for review and follow-up.</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="footer-top">
            <div className="footer-brand"><a className="brand" href="#top"><img src="/talus.png" alt="Talus & Arch logo" width={34} height={34} style={{ objectFit: "contain" }} /><span><span className="brand-name">TALUS &amp; ARCH</span><span className="brand-sub">STONE ATELIER</span></span></a><p>Architectural stone sourcing and procurement coordination for commercial, hospitality, architectural, and luxury residential developments. From material evaluation and supplier quotations to fabrication arrangements and delivery planning.</p></div>
            <div className="footer-col"><h4>Explore</h4><a href="#capabilities">Capabilities</a><a href="#materials">Material focus</a><a href="#process">Procurement process</a><a href="#concepts">Architectural concepts</a><a href="#qualification">Project qualification</a></div>
            <div className="footer-col"><h4>Project inquiries</h4><a href="mailto:info@talusandarch.com">info@talusandarch.com</a><p>Have a project in mind?<br />Let&apos;s review your material requirements.</p><a href="#inquiry">Submit a sourcing inquiry ↗</a></div>
          </div>
          <div className="footer-bottom"><span>© 2026 TALUS &amp; ARCH. ALL RIGHTS RESERVED.</span><span>ARCHITECTURAL STONE SOURCING &amp; PROCUREMENT.</span></div>
          <p className="disclaimer">Talus &amp; Arch coordinates material procurement, fabrication arrangements, and delivery logistics. Installation services are independently contracted. Concept imagery is illustrative and does not represent completed company projects.</p>
        </div>
      </footer>
    </>
  );
}

function SectionHead({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="section-head"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2><p>{description}</p></div>;
}

function Field({ label, full = false, children }: { label: string; full?: boolean; children: ReactNode }) {
  return <div className={`field${full ? " full" : ""}`}><label className="field-label">{label}{children}</label></div>;
}
