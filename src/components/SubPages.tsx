import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Phone,
  Instagram,
  User,
  MessageCircle,
} from 'lucide-react';
import { PROJECTS, ProjectItem, SITE_CONFIG } from '../data/siteData';
import { ArrowCircleButton, CasaImage, SectionLabel } from './ui/CasaPrimitives';

export const ProjectsPage: React.FC<{
  onSelectProject: (slug: string) => void;
  onBackHome: () => void;
}> = ({ onSelectProject, onBackHome }) => {
  const [filter, setFilter] = useState<string>('All');
  const categories = [
    'All',
    'Bedroom & Drawing Room Makeovers',
    'Architecture & Turnkey Renovations',
    'Bespoke & Custom Furniture',
  ];

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="flex w-full flex-col items-center bg-[#F5F1EA] px-6 pt-36 pb-24 max-[809px]:px-4 max-[809px]:pt-28 max-[809px]:pb-16">
      <div className="flex w-full max-w-[1280px] flex-col gap-16">
        {/* Page Heading */}
        <div className="flex flex-col gap-6 border-b border-[#D4C9B8] pb-12">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex w-fit cursor-pointer items-center gap-2 text-[13px] text-[#2C2A29]/75 transition-colors hover:text-[#6F6052]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to home</span>
          </button>

          <SectionLabel>SELECTED WORK*</SectionLabel>
          <h1 className="casa-h2 max-w-[18ch]">
            Luxury residential interiors, custom furniture, and turnkey renovations in Karachi.
          </h1>

          {/* Interactive Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`min-h-[40px] cursor-pointer rounded-full border px-4 py-2 text-[13px] transition-all duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-[#2C2A29] bg-[#2C2A29] text-[#F5F1EA]'
                      : 'border-[#D4C9B8] bg-[#EAE2D4]/70 text-[#2C2A29] hover:border-[#B89B6A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Image Editorial Project Grid */}
        <div className="flex flex-col gap-24 max-[809px]:gap-16">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-8 border-b border-[#D4C9B8] pb-16 last:border-b-0"
            >
              {/* Two-image editorial grid */}
              <div className="grid grid-cols-12 gap-6 max-[809px]:grid-cols-1 max-[809px]:gap-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(project.slug)}
                  className="group col-span-8 cursor-pointer overflow-hidden rounded-[24px] border border-[#D4C9B8] bg-[#EAE2D4] aspect-[16/10] max-[809px]:col-span-1"
                >
                  <CasaImage
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProject(project.slug)}
                  className="group col-span-4 cursor-pointer overflow-hidden rounded-[24px] border border-[#D4C9B8] bg-[#EAE2D4] aspect-[4/5] max-[809px]:col-span-1 max-[809px]:aspect-[16/10]"
                >
                  <CasaImage
                    src={project.secondaryImage}
                    alt={`${project.title} material finish`}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </button>
              </div>

              {/* Project Metadata & Link */}
              <div className="flex flex-row items-end justify-between gap-8 max-[1199px]:flex-col max-[1199px]:items-start">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <h2 className="casa-h3 text-[#6F6052]">{project.title}</h2>
                    <p className="casa-body max-w-[54ch] text-[#2C2A29]/85">{project.summary}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-10 max-[809px]:grid-cols-1 max-[809px]:gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="casa-label text-[#B89B6A]">CATEGORY</span>
                      <span className="casa-body text-[#2C2A29]">{project.category}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="casa-label text-[#B89B6A]">SCOPE</span>
                      <span className="casa-body text-[#2C2A29]">
                        {project.scope.slice(0, 3).join(' · ')}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="casa-label text-[#B89B6A]">LOCATION</span>
                      <span className="casa-body text-[#2C2A29]">
                        {project.location} · <span className="tabular-nums">{project.year}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <ArrowCircleButton
                  label={project.ctaLabel}
                  onClick={() => onSelectProject(project.slug)}
                  variant="charcoal"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ProjectDetailPage: React.FC<{
  slug: string;
  onSelectProject: (slug: string) => void;
  onBackToProjects: () => void;
}> = ({ slug, onSelectProject, onBackToProjects }) => {
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project: ProjectItem = currentIndex >= 0 ? PROJECTS[currentIndex] : PROJECTS[0];
  const nextProject: ProjectItem = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="flex w-full flex-col items-center bg-[#F5F1EA] px-6 pt-36 pb-24 max-[809px]:px-4 max-[809px]:pt-28 max-[809px]:pb-16">
      <div className="flex w-full max-w-[1280px] flex-col gap-20">
        {/* Back Nav */}
        <button
          type="button"
          onClick={onBackToProjects}
          className="inline-flex w-fit cursor-pointer items-center gap-2 text-[13px] text-[#2C2A29]/75 transition-colors hover:text-[#6F6052]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All projects</span>
        </button>

        {/* Main Split Layout: Sticky Info (Left) + Architectural Gallery (Right) */}
        <div className="flex flex-row items-start gap-16 max-[1199px]:flex-col max-[1199px]:gap-12">
          {/* Left Sticky Project Specifications */}
          <div className="w-[38%] min-[1200px]:sticky min-[1200px]:top-28 max-[1199px]:w-full">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <SectionLabel>{project.category.toUpperCase()}*</SectionLabel>
                <h1 className="casa-h2">{project.title}</h1>
              </div>

              <div className="flex flex-col gap-6 border-t border-[#D4C9B8] pt-6">
                <div className="flex flex-col gap-1.5">
                  <span className="casa-label text-[#B89B6A]">DESCRIPTION</span>
                  <p className="casa-body text-[#2C2A29]">{project.description}</p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="casa-label text-[#B89B6A]">FOCUS</span>
                  <p className="casa-body text-[#2C2A29]">{project.scope.join(' · ')}</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <span className="casa-label text-[#B89B6A]">LOCATION</span>
                    <p className="casa-body text-[#2C2A29]">{project.location}</p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="casa-label text-[#B89B6A]">YEAR</span>
                    <p className="casa-body tabular-nums text-[#2C2A29]">{project.year}</p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="casa-label text-[#B89B6A]">TYPOLOGY</span>
                    <p className="casa-body text-[#2C2A29]">{project.dimensions}</p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="casa-label text-[#B89B6A]">STATUS</span>
                    <p className="casa-body text-[#2C2A29]">{project.duration}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="casa-label text-[#B89B6A]">MATERIALS</span>
                  <ul className="flex flex-col gap-1.5 text-[14px] text-[#2C2A29]/90">
                    {project.materials.map((m) => (
                      <li key={m}>· {m}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2">
                <ArrowCircleButton
                  label="Inquire on WhatsApp"
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="charcoal"
                />
              </div>
            </div>
          </div>

          {/* Right Architectural Visuals */}
          <div className="flex flex-1 flex-col gap-6 max-[1199px]:w-full">
            <div className="overflow-hidden rounded-[24px] border border-[#D4C9B8] bg-[#EAE2D4] aspect-[4/3]">
              <CasaImage src={project.image} alt={project.title} className="h-full w-full" />
            </div>
            <div className="overflow-hidden rounded-[24px] border border-[#D4C9B8] bg-[#EAE2D4] aspect-[4/3]">
              <CasaImage
                src={project.secondaryImage}
                alt={`${project.title} material finish`}
                className="h-full w-full"
              />
            </div>
          </div>
        </div>

        {/* Next Project Banner */}
        <button
          type="button"
          onClick={() => onSelectProject(nextProject.slug)}
          className="group relative flex min-h-[280px] w-full cursor-pointer items-end justify-between overflow-hidden rounded-[32px] border border-[#D4C9B8] bg-[#2C2A29] p-10 text-left max-[809px]:p-6"
        >
          <div className="absolute inset-0 z-0 opacity-50">
            <CasaImage
              src={nextProject.image}
              alt={nextProject.title}
              className="h-full w-full"
              imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(44,42,41,0.90) 0%, rgba(44,42,41,0.45) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col gap-2">
            <span className="casa-label text-[#C9AD7E]">NEXT PROJECT</span>
            <h2 className="casa-h2 !text-[#F5F1EA]">{nextProject.title}</h2>
          </div>

          <span className="relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C9AD7E]/60 bg-[#F5F1EA]/10 text-[#C9AD7E] transition-all duration-300 group-hover:bg-[#C9AD7E] group-hover:text-[#2C2A29]">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </button>
      </div>
    </div>
  );
};

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  location?: string;
  message?: string;
}

export const ContactPage: React.FC<{
  preselectedService?: string;
  onBackHome: () => void;
}> = ({ preselectedService, onBackHome }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState(
    preselectedService ? `Interested in: ${preselectedService}. ` : ''
  );

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validateClient = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!firstName.trim()) nextErrors.firstName = 'First name is required.';
    if (!lastName.trim()) nextErrors.lastName = 'Last name is required.';
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || !/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!location.trim()) nextErrors.location = 'Project location is required.';
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please share a brief description (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          location,
          budget,
          message,
          serviceInterest: preselectedService,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        if (data.fields) setErrors(data.fields);
        setSubmitError(data.error || 'Could not submit inquiry. Please check your entries.');
      } else {
        setSubmittedRef(data.inquiry?.id || 'CONFIRMED');
      }
    } catch {
      setSubmitError(
        `Network error while submitting your inquiry. Please contact us on WhatsApp (${SITE_CONFIG.contact.phone}) or Instagram (${SITE_CONFIG.contact.instagramHandle}).`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex w-full flex-col items-center bg-[#F5F1EA] px-6 pt-36 pb-24 max-[809px]:px-4 max-[809px]:pt-28 max-[809px]:pb-16">
      <div className="flex w-full max-w-[1280px] flex-col gap-12">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex w-fit cursor-pointer items-center gap-2 text-[13px] text-[#2C2A29]/75 transition-colors hover:text-[#6F6052]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to home</span>
        </button>

        <div className="grid grid-cols-12 gap-8 max-[1199px]:grid-cols-1">
          {/* Left Inquiry Form Panel (Warm Beige #EAE2D4) */}
          <div className="col-span-7 rounded-[32px] border border-[#D4C9B8] bg-[#EAE2D4] p-10 max-[809px]:col-span-1 max-[809px]:rounded-[24px] max-[809px]:p-6">
            <div className="flex flex-col gap-4 pb-8">
              <SectionLabel>INQUIRIES*</SectionLabel>
              <h1 className="casa-h2">Planning a luxury residence or room makeover?</h1>
              <p className="casa-body text-[#2C2A29]/85">
                Share your project brief for residential interiors, custom upholstered furniture, 3D
                visualization, or turnkey renovations in DHA Karachi and Clifton.
              </p>
            </div>

            {submittedRef ? (
              <div
                role="status"
                className="flex flex-col gap-5 rounded-[24px] border border-[#D4C9B8] bg-[#F5F1EA] p-8"
              >
                <div className="flex items-center gap-3 text-[#6F6052]">
                  <CheckCircle2 className="h-6 w-6 text-[#B89B6A]" />
                  <span className="casa-label">INQUIRY RECORDED · REF {submittedRef}</span>
                </div>
                <h2 className="casa-h3 text-[#6F6052]">
                  Thank you, {firstName}. Your inquiry has been received.
                </h2>
                <p className="casa-body text-[#2C2A29]">
                  Unzilla Niazi and the studio team will review your brief for {location} and reach
                  out via phone or WhatsApp at {phone}. You can also message us directly on WhatsApp
                  ({SITE_CONFIG.contact.phone}).
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <ArrowCircleButton
                    label="Chat on WhatsApp"
                    href={SITE_CONFIG.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="charcoal"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setFirstName('');
                      setLastName('');
                      setEmail('');
                      setPhone('');
                      setLocation('');
                      setBudget('');
                      setMessage('');
                    }}
                    className="cursor-pointer text-[14px] text-[#6F6052] underline underline-offset-4 hover:text-[#2C2A29]"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                {/* Name Row */}
                <div className="grid grid-cols-2 gap-4 max-[809px]:grid-cols-1">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="firstName" className="casa-label text-[#6F6052]">
                      FIRST NAME *
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. Ayesha"
                      className="min-h-[46px] rounded-[12px] border border-[#D4C9B8] bg-[#F5F1EA] px-4 text-[15px] text-[#2C2A29] placeholder:text-[#2C2A29]/45 focus:border-[#B89B6A] focus:outline-none"
                    />
                    {errors.firstName && (
                      <span className="text-[12px] text-[#6F6052] font-medium">
                        {errors.firstName}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="lastName" className="casa-label text-[#6F6052]">
                      LAST NAME *
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="e.g. Khan"
                      className="min-h-[46px] rounded-[12px] border border-[#D4C9B8] bg-[#F5F1EA] px-4 text-[15px] text-[#2C2A29] placeholder:text-[#2C2A29]/45 focus:border-[#B89B6A] focus:outline-none"
                    />
                    {errors.lastName && (
                      <span className="text-[12px] text-[#6F6052] font-medium">
                        {errors.lastName}
                      </span>
                    )}
                  </div>
                </div>

                {/* Contact Row */}
                <div className="grid grid-cols-2 gap-4 max-[809px]:grid-cols-1">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="casa-label text-[#6F6052]">
                      PHONE / WHATSAPP *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 3XX XXXXXXX"
                      className="min-h-[46px] rounded-[12px] border border-[#D4C9B8] bg-[#F5F1EA] px-4 text-[15px] text-[#2C2A29] placeholder:text-[#2C2A29]/45 focus:border-[#B89B6A] focus:outline-none"
                    />
                    {errors.phone && (
                      <span className="text-[12px] text-[#6F6052] font-medium">{errors.phone}</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="casa-label text-[#6F6052]">
                      EMAIL ADDRESS (OPTIONAL)
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="min-h-[46px] rounded-[12px] border border-[#D4C9B8] bg-[#F5F1EA] px-4 text-[15px] text-[#2C2A29] placeholder:text-[#2C2A29]/45 focus:border-[#B89B6A] focus:outline-none"
                    />
                    {errors.email && (
                      <span className="text-[12px] text-[#6F6052] font-medium">{errors.email}</span>
                    )}
                  </div>
                </div>

                {/* Project Details Row */}
                <div className="grid grid-cols-2 gap-4 max-[809px]:grid-cols-1">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="location" className="casa-label text-[#6F6052]">
                      PROJECT LOCATION *
                    </label>
                    <input
                      id="location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. DHA Phase 8, Clifton, Karachi"
                      className="min-h-[46px] rounded-[12px] border border-[#D4C9B8] bg-[#F5F1EA] px-4 text-[15px] text-[#2C2A29] placeholder:text-[#2C2A29]/45 focus:border-[#B89B6A] focus:outline-none"
                    />
                    {errors.location && (
                      <span className="text-[12px] text-[#6F6052] font-medium">
                        {errors.location}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="budget" className="casa-label text-[#6F6052]">
                      PROJECT SCOPE / BUDGET (OPTIONAL)
                    </label>
                    <input
                      id="budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="e.g. Full residence, bedroom makeover, 3D study"
                      className="min-h-[46px] rounded-[12px] border border-[#D4C9B8] bg-[#F5F1EA] px-4 text-[15px] text-[#2C2A29] placeholder:text-[#2C2A29]/45 focus:border-[#B89B6A] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="casa-label text-[#6F6052]">
                    TELL US ABOUT YOUR SPACE *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your home size, rooms to redesign, lighting or furniture preferences, and target timeline..."
                    className="rounded-[12px] border border-[#D4C9B8] bg-[#F5F1EA] p-4 text-[15px] text-[#2C2A29] placeholder:text-[#2C2A29]/45 focus:border-[#B89B6A] focus:outline-none"
                  />
                  {errors.message && (
                    <span className="text-[12px] text-[#6F6052] font-medium">{errors.message}</span>
                  )}
                </div>

                {submitError && (
                  <p role="alert" className="text-[13px] text-[#6F6052] font-medium">
                    {submitError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-[#2C2A29] px-7 py-3 text-[15px] font-medium text-[#F5F1EA] transition-colors duration-200 hover:bg-[#6F6052] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>{submitting ? 'Submitting inquiry...' : 'Send inquiry'}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C9AD7E]" />
                  </button>

                  <a
                    href={SITE_CONFIG.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] text-[#6F6052] underline decoration-[#B89B6A] underline-offset-4 hover:text-[#2C2A29]"
                  >
                    <span>Chat on WhatsApp ({SITE_CONFIG.contact.phone})</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right Studio Details Panel (Charcoal Grey #2C2A29 with Soft Gold accents) */}
          <div className="col-span-5 flex flex-col justify-between gap-8 rounded-[32px] bg-[#2C2A29] p-10 text-[#F5F1EA] max-[1199px]:col-span-1 max-[809px]:rounded-[24px] max-[809px]:p-6">
            <div className="flex flex-col gap-6">
              <span className="casa-label text-[#C9AD7E]">{SITE_CONFIG.brandShort}</span>
              <h2 className="casa-h3 !text-[#F5F1EA]">{SITE_CONFIG.designStyle}.</h2>

              <div className="overflow-hidden rounded-[20px] aspect-[16/10] bg-[#EAE2D4]">
                <CasaImage
                  src={SITE_CONFIG.hero.image}
                  alt="Unzilla Interiors contemporary luxury residential interior"
                  className="h-full w-full"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-[#EAE2D4]/20 pt-6 text-[14px]">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-[#C9AD7E]" />
                <span>
                  {SITE_CONFIG.founder} · {SITE_CONFIG.role}
                </span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9AD7E]" />
                <div className="flex flex-col gap-0.5">
                  <span>{SITE_CONFIG.contact.location}</span>
                  <span className="text-[12px] text-[#EAE2D4]/75">
                    Serving {SITE_CONFIG.contact.serviceAreasLabel}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9AD7E]" />
                <a href={SITE_CONFIG.contact.phoneHref} className="tabular-nums hover:underline">
                  {SITE_CONFIG.contact.phone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C9AD7E]" />
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  WhatsApp Direct Consultation
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#C9AD7E]" />
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {SITE_CONFIG.contact.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
