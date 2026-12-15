import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, MapPin, Mail, Instagram, User } from 'lucide-react';
import { PROJECTS, ProjectItem, SITE_CONFIG } from '../data/siteData';
import { ArrowCircleButton, CasaImage, SectionLabel } from './ui/CasaPrimitives';

export const ProjectsPage: React.FC<{
  onSelectProject: (slug: string) => void;
  onBackHome: () => void;
}> = ({ onSelectProject, onBackHome }) => {
  const [filter, setFilter] = useState<string>('All');
  const categories = [
    'All',
    'Interior Styling & Finishes',
    'Commercial / Hospitality',
    'Residential Lobby & 3D',
    'Bespoke Furniture & Art',
  ];

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="flex w-full flex-col items-center bg-[#EAE4D7] px-6 pt-36 pb-24 max-[809px]:px-4 max-[809px]:pt-28 max-[809px]:pb-16">
      <div className="flex w-full max-w-[1280px] flex-col gap-16">
        {/* Page Heading */}
        <div className="flex flex-col gap-6 border-b border-[#C9C1B0] pb-12">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex w-fit cursor-pointer items-center gap-2 text-[13px] text-[#2E2D26]/75 transition-colors hover:text-[#726E5B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to home</span>
          </button>

          <SectionLabel>SELECTED WORK*</SectionLabel>
          <h1 className="casa-h2 max-w-[18ch]">
            Interiors, custom furniture, and sculptural installations in Karachi.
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
                      ? 'border-[#726E5B] bg-[#726E5B] text-[#EAE4D7]'
                      : 'border-[#C9C1B0] bg-[#DFD8C8]/60 text-[#2E2D26] hover:border-[#726E5B]'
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
              className="flex flex-col gap-8 border-b border-[#C9C1B0] pb-16 last:border-b-0"
            >
              {/* Two-image editorial grid */}
              <div className="grid grid-cols-12 gap-6 max-[809px]:grid-cols-1 max-[809px]:gap-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(project.slug)}
                  className="group col-span-8 cursor-pointer overflow-hidden rounded-[24px] border border-[#C9C1B0] bg-[#DFD8C8] aspect-[16/10] max-[809px]:col-span-1"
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
                  className="group col-span-4 cursor-pointer overflow-hidden rounded-[24px] border border-[#C9C1B0] bg-[#DFD8C8] aspect-[4/5] max-[809px]:col-span-1 max-[809px]:aspect-[16/10]"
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
                    <h2 className="casa-h3 text-[#726E5B]">{project.title}</h2>
                    <p className="casa-body max-w-[54ch] text-[#2E2D26]/85">{project.summary}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-10 max-[809px]:grid-cols-1 max-[809px]:gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="casa-label text-[#726E5B]">CATEGORY</span>
                      <span className="casa-body text-[#2E2D26]">{project.category}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="casa-label text-[#726E5B]">SCOPE</span>
                      <span className="casa-body text-[#2E2D26]">
                        {project.scope.slice(0, 3).join(' · ')}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="casa-label text-[#726E5B]">LOCATION</span>
                      <span className="casa-body text-[#2E2D26]">
                        {project.location} · <span className="tabular-nums">{project.year}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <ArrowCircleButton
                  label={project.ctaLabel}
                  onClick={() => onSelectProject(project.slug)}
                  variant="olive"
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
    <div className="flex w-full flex-col items-center bg-[#EAE4D7] px-6 pt-36 pb-24 max-[809px]:px-4 max-[809px]:pt-28 max-[809px]:pb-16">
      <div className="flex w-full max-w-[1280px] flex-col gap-20">
        {/* Back Nav */}
        <button
          type="button"
          onClick={onBackToProjects}
          className="inline-flex w-fit cursor-pointer items-center gap-2 text-[13px] text-[#2E2D26]/75 transition-colors hover:text-[#726E5B]"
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

              <div className="flex flex-col gap-6 border-t border-[#C9C1B0] pt-6">
                <div className="flex flex-col gap-1.5">
                  <span className="casa-label text-[#726E5B]">DESCRIPTION</span>
                  <p className="casa-body text-[#2E2D26]">{project.description}</p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="casa-label text-[#726E5B]">FOCUS</span>
                  <p className="casa-body text-[#2E2D26]">{project.scope.join(' · ')}</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <span className="casa-label text-[#726E5B]">LOCATION</span>
                    <p className="casa-body text-[#2E2D26]">{project.location}</p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="casa-label text-[#726E5B]">YEAR</span>
                    <p className="casa-body tabular-nums text-[#2E2D26]">{project.year}</p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="casa-label text-[#726E5B]">TYPOLOGY</span>
                    <p className="casa-body text-[#2E2D26]">{project.dimensions}</p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="casa-label text-[#726E5B]">STATUS</span>
                    <p className="casa-body text-[#2E2D26]">{project.duration}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="casa-label text-[#726E5B]">MATERIALS</span>
                  <ul className="flex flex-col gap-1.5 text-[14px] text-[#2E2D26]/90">
                    {project.materials.map((m) => (
                      <li key={m}>· {m}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2">
                <ArrowCircleButton
                  label="Inquire via Instagram"
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="olive"
                />
              </div>
            </div>
          </div>

          {/* Right Architectural Visuals */}
          <div className="flex flex-1 flex-col gap-6 max-[1199px]:w-full">
            <div className="overflow-hidden rounded-[24px] border border-[#C9C1B0] bg-[#DFD8C8] aspect-[4/3]">
              <CasaImage src={project.image} alt={project.title} className="h-full w-full" />
            </div>
            <div className="overflow-hidden rounded-[24px] border border-[#C9C1B0] bg-[#DFD8C8] aspect-[4/3]">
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
          className="group relative flex min-h-[280px] w-full cursor-pointer items-end justify-between overflow-hidden rounded-[32px] border border-[#C9C1B0] bg-[#726E5B] p-10 text-left max-[809px]:p-6"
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
                  'linear-gradient(90deg, rgba(46,45,38,0.88) 0%, rgba(46,45,38,0.45) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col gap-2">
            <span className="casa-label text-[#EAE4D7]/80">NEXT PROJECT</span>
            <h2 className="casa-h2 !text-[#EAE4D7]">{nextProject.title}</h2>
          </div>

          <span className="relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#EAE4D7]/50 bg-[#EAE4D7]/15 text-[#EAE4D7] transition-all duration-300 group-hover:bg-[#EAE4D7] group-hover:text-[#726E5B]">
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
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.trim() && !/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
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
        'Network error while submitting your inquiry. Please inquire via Instagram (@siro_studio) or hello@sirostudio.pk.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex w-full flex-col items-center bg-[#EAE4D7] px-6 pt-36 pb-24 max-[809px]:px-4 max-[809px]:pt-28 max-[809px]:pb-16">
      <div className="flex w-full max-w-[1280px] flex-col gap-12">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex w-fit cursor-pointer items-center gap-2 text-[13px] text-[#2E2D26]/75 transition-colors hover:text-[#726E5B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to home</span>
        </button>

        <div className="grid grid-cols-12 gap-8 max-[1199px]:grid-cols-1">
          {/* Left Inquiry Form Panel (Soft Linen #DFD8C8) */}
          <div className="col-span-7 rounded-[32px] border border-[#C9C1B0] bg-[#DFD8C8] p-10 max-[809px]:col-span-1 max-[809px]:rounded-[24px] max-[809px]:p-6">
            <div className="flex flex-col gap-4 pb-8">
              <SectionLabel>INQUIRIES*</SectionLabel>
              <h1 className="casa-h2">A space in mind? Let&apos;s make it intentional.</h1>
              <p className="casa-body text-[#2E2D26]/85">
                Whether you are planning a residential interior, commercial space, bespoke furniture
                commission, or 3D visualization study in Karachi, write to us or connect directly on
                Instagram.
              </p>
            </div>

            {submittedRef ? (
              <div
                role="status"
                className="flex flex-col gap-5 rounded-[24px] border border-[#C9C1B0] bg-[#EAE4D7] p-8"
              >
                <div className="flex items-center gap-3 text-[#726E5B]">
                  <CheckCircle2 className="h-6 w-6" />
                  <span className="casa-label">INQUIRY RECORDED · REF {submittedRef}</span>
                </div>
                <h2 className="casa-h3 text-[#726E5B]">
                  Thank you, {firstName}. Your inquiry has been received.
                </h2>
                <p className="casa-body text-[#2E2D26]">
                  Siro Studio will review your brief for {location} and follow up from{' '}
                  {SITE_CONFIG.contact.email}. You can also message us directly via Instagram (
                  {SITE_CONFIG.contact.instagramHandle}).
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <ArrowCircleButton
                    label="Message on Instagram"
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="olive"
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
                    className="cursor-pointer text-[14px] text-[#726E5B] underline underline-offset-4 hover:text-[#2E2D26]"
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
                    <label htmlFor="firstName" className="casa-label text-[#726E5B]">
                      FIRST NAME *
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. Zara"
                      className="min-h-[46px] rounded-[12px] border border-[#C9C1B0] bg-[#EAE4D7] px-4 text-[15px] text-[#2E2D26] placeholder:text-[#2E2D26]/45 focus:border-[#726E5B] focus:outline-none"
                    />
                    {errors.firstName && (
                      <span className="text-[12px] text-[#726E5B] font-medium">
                        {errors.firstName}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="lastName" className="casa-label text-[#726E5B]">
                      LAST NAME *
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="e.g. Tariq"
                      className="min-h-[46px] rounded-[12px] border border-[#C9C1B0] bg-[#EAE4D7] px-4 text-[15px] text-[#2E2D26] placeholder:text-[#2E2D26]/45 focus:border-[#726E5B] focus:outline-none"
                    />
                    {errors.lastName && (
                      <span className="text-[12px] text-[#726E5B] font-medium">
                        {errors.lastName}
                      </span>
                    )}
                  </div>
                </div>

                {/* Contact Row */}
                <div className="grid grid-cols-2 gap-4 max-[809px]:grid-cols-1">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="casa-label text-[#726E5B]">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="min-h-[46px] rounded-[12px] border border-[#C9C1B0] bg-[#EAE4D7] px-4 text-[15px] text-[#2E2D26] placeholder:text-[#2E2D26]/45 focus:border-[#726E5B] focus:outline-none"
                    />
                    {errors.email && (
                      <span className="text-[12px] text-[#726E5B] font-medium">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="casa-label text-[#726E5B]">
                      PHONE NUMBER (OPTIONAL)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Optional contact number"
                      className="min-h-[46px] rounded-[12px] border border-[#C9C1B0] bg-[#EAE4D7] px-4 text-[15px] text-[#2E2D26] placeholder:text-[#2E2D26]/45 focus:border-[#726E5B] focus:outline-none"
                    />
                    {errors.phone && (
                      <span className="text-[12px] text-[#726E5B] font-medium">
                        {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                {/* Project Details Row */}
                <div className="grid grid-cols-2 gap-4 max-[809px]:grid-cols-1">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="location" className="casa-label text-[#726E5B]">
                      PROJECT LOCATION *
                    </label>
                    <input
                      id="location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Clifton, DHA Phase 8, Karachi"
                      className="min-h-[46px] rounded-[12px] border border-[#C9C1B0] bg-[#EAE4D7] px-4 text-[15px] text-[#2E2D26] placeholder:text-[#2E2D26]/45 focus:border-[#726E5B] focus:outline-none"
                    />
                    {errors.location && (
                      <span className="text-[12px] text-[#726E5B] font-medium">
                        {errors.location}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="budget" className="casa-label text-[#726E5B]">
                      PROJECT SCOPE / BUDGET (OPTIONAL)
                    </label>
                    <input
                      id="budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="e.g. Full residence, bespoke piece, 3D study"
                      className="min-h-[46px] rounded-[12px] border border-[#C9C1B0] bg-[#EAE4D7] px-4 text-[15px] text-[#2E2D26] placeholder:text-[#2E2D26]/45 focus:border-[#726E5B] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="casa-label text-[#726E5B]">
                    TELL US ABOUT YOUR SPACE *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your spatial goals, furniture pieces, material inspirations, or timeline..."
                    className="rounded-[12px] border border-[#C9C1B0] bg-[#EAE4D7] p-4 text-[15px] text-[#2E2D26] placeholder:text-[#2E2D26]/45 focus:border-[#726E5B] focus:outline-none"
                  />
                  {errors.message && (
                    <span className="text-[12px] text-[#726E5B] font-medium">
                      {errors.message}
                    </span>
                  )}
                </div>

                {submitError && (
                  <p role="alert" className="text-[13px] text-[#726E5B] font-medium">
                    {submitError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-[#726E5B] px-7 py-3 text-[15px] font-medium text-[#EAE4D7] transition-colors duration-200 hover:bg-[#2E2D26] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>{submitting ? 'Submitting inquiry...' : 'Send inquiry'}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] text-[#726E5B] underline decoration-[#C9C1B0] underline-offset-4 hover:text-[#2E2D26]"
                  >
                    <span>Inquire via Instagram ({SITE_CONFIG.contact.instagramHandle})</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right Studio Details Panel (Earthy Olive Taupe #726E5B) */}
          <div className="col-span-5 flex flex-col justify-between gap-8 rounded-[32px] bg-[#726E5B] p-10 text-[#EAE4D7] max-[1199px]:col-span-1 max-[809px]:rounded-[24px] max-[809px]:p-6">
            <div className="flex flex-col gap-6">
              <span className="casa-label text-[#EAE4D7]/80">{SITE_CONFIG.brandShort}</span>
              <h2 className="casa-h3 !text-[#EAE4D7]">
                Less ordinary, a lot more intentional.
              </h2>

              <div className="overflow-hidden rounded-[20px] aspect-[16/10] bg-[#DFD8C8]">
                <CasaImage
                  src={SITE_CONFIG.hero.image}
                  alt="Siro Studio quiet luxury interior aesthetic"
                  className="h-full w-full"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-[#EAE4D7]/25 pt-6 text-[14px]">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-[#EAE4D7]/80" />
                <span>Founded by {SITE_CONFIG.founder}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EAE4D7]/80" />
                <span>{SITE_CONFIG.contact.location}</span>
              </div>
              <div className="flex items-start gap-3">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#EAE4D7]/80" />
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {SITE_CONFIG.contact.instagramHandle}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#EAE4D7]/80" />
                <a href={SITE_CONFIG.contact.emailHref} className="hover:underline break-all">
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
