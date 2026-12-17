import { type FormEvent, useEffect, useState } from 'react';
import { Briefcase, CheckCircle2, Clock, Mail, MapPin, PhoneCall, Send, X } from 'lucide-react';
import { JOB_CATEGORIES, JOB_POSTINGS, type JobPosting } from '../data/careers';

export function CareersPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [activeJob, setActiveJob] = useState<JobPosting | null>(null);
  const [resumeName, setResumeName] = useState('');
  const [resumeEmail, setResumeEmail] = useState('');
  const [resumePhone, setResumePhone] = useState('');
  const [resumeMessage, setResumeMessage] = useState('');
  const [resumeSubmitted, setResumeSubmitted] = useState(false);

  // Per-job application modal form state
  const [applyName, setApplyName] = useState('');
  const [applyEmail, setApplyEmail] = useState('');
  const [applyPhone, setApplyPhone] = useState('');
  const [applyCoverLetter, setApplyCoverLetter] = useState('');
  const [applyResumeFile, setApplyResumeFile] = useState<string>('');
  const [applyConsent, setApplyConsent] = useState(false);
  const [applySubmitted, setApplySubmitted] = useState(false);

  const openJobModal = (job: JobPosting) => {
    setActiveJob(job);
    setApplyName('');
    setApplyEmail('');
    setApplyPhone('');
    setApplyCoverLetter('');
    setApplyResumeFile('');
    setApplyConsent(false);
    setApplySubmitted(false);
  };

  const handleJobApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !applyName.trim() ||
      !applyEmail.trim() ||
      !applyPhone.trim() ||
      !applyCoverLetter.trim() ||
      !applyResumeFile ||
      !applyConsent
    ) {
      return;
    }
    setApplySubmitted(true);
  };

  const handleResumeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!resumeName.trim() || !resumeEmail.trim() || !resumePhone.trim() || !resumeMessage.trim()) {
      return;
    }
    setResumeSubmitted(true);
  };

  const filteredJobs = JOB_POSTINGS.filter((job) => {
    const matchCategory = selectedCategory === 'all' || job.category === selectedCategory;
    const matchType = selectedType === 'all' || job.jobType === selectedType;
    const matchLocation = selectedLocation === 'all' || job.location === selectedLocation;
    return matchCategory && matchType && matchLocation;
  });

  useEffect(() => {
    if (!activeJob) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveJob(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeJob]);

  return (
    <div className="w-full bg-white text-slate-900">
      <section className="w-full bg-white pt-8 pb-14 sm:pt-10 sm:pb-20" aria-label="Careers">
        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-8">
          {/* Header */}
          <div className="border-b border-slate-200 pb-6 space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                Careers
              </h1>
              <p className="text-sm font-medium text-slate-600">
                {filteredJobs.length} Open Position{filteredJobs.length === 1 ? '' : 's'}
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Careers at Basavatarakam Indo-American Cancer Hospital &amp; Research Institute &ndash;
              Be a part of one of the reputed trust Cancer Hospital.
            </p>

            {/* HR Contact Info Bar */}
            <div className="rounded-none border border-slate-200 border-l-4 border-l-[#9B56B7] bg-[#F7EFFB]/40 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 text-xs sm:text-sm">
              <span className="font-semibold text-slate-900">
                For further details please contact:
              </span>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="inline-flex flex-wrap items-center gap-1.5 text-slate-700">
                  <Mail className="h-4 w-4 text-[#9B56B7] shrink-0" />
                  <a
                    href="mailto:hroffice@basavatarakam.org"
                    className="font-semibold text-[#9B56B7] hover:underline"
                  >
                    hroffice@basavatarakam.org
                  </a>
                  <span className="text-slate-400">/</span>
                  <a
                    href="mailto:career@basavatarakam.org"
                    className="font-semibold text-[#9B56B7] hover:underline"
                  >
                    career@basavatarakam.org
                  </a>
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-700">
                  <PhoneCall className="h-4 w-4 text-[#9B56B7] shrink-0" />
                  <span>
                    Telephone No:{' '}
                    <a
                      href="tel:04023551235"
                      className="font-semibold text-slate-900 hover:text-[#9B56B7]"
                    >
                      040-2355 1235
                    </a>{' '}
                    Extn: <strong className="text-slate-900">2266</strong>
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border border-slate-200 bg-white p-4 sm:p-5">
            <div className="space-y-1.5">
              <label
                htmlFor="career-category"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Job Category
              </label>
              <select
                id="career-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-none border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#9B56B7] focus:outline-none"
              >
                <option value="all">All Job Category</option>
                {JOB_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="career-type"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Job Type
              </label>
              <select
                id="career-type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full rounded-none border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#9B56B7] focus:outline-none"
              >
                <option value="all">All Job Type</option>
                <option value="Full Time">Full Time</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="career-location"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Job Location
              </label>
              <select
                id="career-location"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full rounded-none border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#9B56B7] focus:outline-none"
              >
                <option value="all">All Job Location</option>
                <option value="Hyderabad">Hyderabad</option>
              </select>
            </div>
          </div>

          {/* Jobs Grid */}
          {filteredJobs.length === 0 ? (
            <div className="rounded-none border border-slate-200 bg-white p-8 text-center text-sm sm:text-base text-slate-600">
              No job openings match your selected filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="rounded-none border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5 hover:border-[#9B56B7] transition-colors"
                >
                  <div className="space-y-3">
                    {job.category && (
                      <span className="inline-block rounded-none border border-[#9B56B7]/30 bg-[#F7EFFB] px-2.5 py-1 text-xs font-semibold text-[#9B56B7]">
                        {job.category}
                      </span>
                    )}

                    <h2 className="text-lg font-semibold tracking-tight text-slate-900 leading-snug">
                      {job.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-[#9B56B7] shrink-0" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-[#9B56B7] shrink-0" />
                        {job.jobType}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <button
                      type="button"
                      onClick={() => openJobModal(job)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[#9B56B7] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#8342A0] cursor-pointer"
                    >
                      More Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Submit Your Resume Here */}
          <div className="border-t border-slate-200 pt-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-4">
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                  Submit Your Resume Here:
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Share your details and message below to express interest in joining Basavatarakam
                  Indo-American Cancer Hospital &amp; Research Institute.
                </p>

                <div className="rounded-none border border-slate-200 border-l-4 border-l-[#9B56B7] bg-white p-5 space-y-3 text-sm text-slate-700">
                  <div className="font-semibold text-slate-900">Contact</div>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-[#9B56B7] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">
                      <strong className="font-semibold text-slate-900">Head Office</strong>
                      <br />
                      Basavatarakam Indo American Cancer Hospital &amp; Research Institute, Road No
                      14, Banjara Hills, Hyderabad 500034, Andhra Pradesh, India.
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <PhoneCall className="h-4 w-4 text-[#9B56B7] shrink-0" />
                    <span>
                      <a
                        href="tel:04023551235"
                        className="font-semibold text-slate-900 hover:text-[#9B56B7]"
                      >
                        040-23551235
                      </a>
                      - Ext <strong className="text-slate-900">2266</strong>
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Mail className="h-4 w-4 text-[#9B56B7] shrink-0" />
                    <a
                      href="mailto:career@basavatarakam.org"
                      className="font-semibold text-[#9B56B7] hover:underline"
                    >
                      career@basavatarakam.org
                    </a>
                    <span className="text-slate-400">/</span>
                    <a
                      href="mailto:hroffice@basavatarakam.org"
                      className="font-semibold text-[#9B56B7] hover:underline"
                    >
                      hroffice@basavatarakam.org
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                {resumeSubmitted ? (
                  <div className="rounded-none border border-[#9B56B7]/40 bg-[#F7EFFB]/50 p-6 sm:p-8 space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-[#9B56B7] shrink-0 mt-0.5" />
                      <div className="space-y-1.5">
                        <h3 className="text-lg font-semibold text-slate-900">
                          Thank you, {resumeName}!
                        </h3>
                        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                          Your application details have been captured. To attach your CV/resume
                          directly, please email{' '}
                          <a
                            href={`mailto:hroffice@basavatarakam.org?subject=${encodeURIComponent(
                              `Career Application - ${resumeName}`
                            )}&body=${encodeURIComponent(
                              `Name: ${resumeName}\nEmail: ${resumeEmail}\nPhone: ${resumePhone}\n\nMessage:\n${resumeMessage}`
                            )}`}
                            className="font-semibold text-[#9B56B7] hover:underline"
                          >
                            hroffice@basavatarakam.org
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setResumeName('');
                        setResumeEmail('');
                        setResumePhone('');
                        setResumeMessage('');
                        setResumeSubmitted(false);
                      }}
                      className="inline-flex items-center rounded-none border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:border-[#9B56B7] hover:text-[#9B56B7] cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleResumeSubmit}
                    className="rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5 sm:col-span-2">
                        <label
                          htmlFor="resume-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                        >
                          Name <span className="text-[#9B56B7]">*</span>
                        </label>
                        <input
                          id="resume-name"
                          type="text"
                          required
                          value={resumeName}
                          onChange={(e) => setResumeName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full rounded-none border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#9B56B7] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="resume-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                        >
                          Email <span className="text-[#9B56B7]">*</span>
                        </label>
                        <input
                          id="resume-email"
                          type="email"
                          required
                          value={resumeEmail}
                          onChange={(e) => setResumeEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-none border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#9B56B7] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="resume-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                        >
                          Phone Number <span className="text-[#9B56B7]">*</span>
                        </label>
                        <input
                          id="resume-phone"
                          type="tel"
                          required
                          value={resumePhone}
                          onChange={(e) => setResumePhone(e.target.value)}
                          placeholder="Enter phone number"
                          className="w-full rounded-none border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#9B56B7] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label
                          htmlFor="resume-message"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                        >
                          Message <span className="text-[#9B56B7]">*</span>
                        </label>
                        <textarea
                          id="resume-message"
                          required
                          rows={4}
                          value={resumeMessage}
                          onChange={(e) => setResumeMessage(e.target.value)}
                          placeholder="Mention the position applied for, qualification, and experience"
                          className="w-full rounded-none border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#9B56B7] focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-none bg-[#9B56B7] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8342A0] cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Details Modal */}
      {activeJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeJob.title}
          onClick={() => setActiveJob(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-none border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="space-y-2">
                {activeJob.category && (
                  <span className="inline-block rounded-none border border-[#9B56B7]/30 bg-[#F7EFFB] px-2.5 py-1 text-xs font-semibold text-[#9B56B7]">
                    {activeJob.category}
                  </span>
                )}
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                  {activeJob.title}
                </h2>
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600">
                  {activeJob.postedDate && (
                    <span className="font-medium text-slate-500">{activeJob.postedDate}</span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#9B56B7]" />
                    {activeJob.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-[#9B56B7]" />
                    {activeJob.jobType}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveJob(null)}
                aria-label="Close job details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-slate-200 bg-white text-slate-600 hover:border-[#9B56B7] hover:text-[#9B56B7] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {activeJob.details ? (
              <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                <div className="border border-slate-200 divide-y divide-slate-200 text-sm">
                  {activeJob.details.position && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 px-4 py-2.5">
                      <div className="sm:col-span-4 font-semibold text-slate-800">Position</div>
                      <div className="sm:col-span-8 text-slate-900">
                        {activeJob.details.position}
                      </div>
                    </div>
                  )}
                  {activeJob.details.education && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 px-4 py-2.5">
                      <div className="sm:col-span-4 font-semibold text-slate-800">Education</div>
                      <div className="sm:col-span-8 text-slate-900">
                        {activeJob.details.education}
                      </div>
                    </div>
                  )}
                  {activeJob.details.qualification && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 px-4 py-2.5">
                      <div className="sm:col-span-4 font-semibold text-slate-800">
                        Qualification
                      </div>
                      <div className="sm:col-span-8 text-slate-900">
                        {activeJob.details.qualification}
                      </div>
                    </div>
                  )}
                  {activeJob.details.experience && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 px-4 py-2.5">
                      <div className="sm:col-span-4 font-semibold text-slate-800">Experience</div>
                      <div className="sm:col-span-8 text-slate-900">
                        {activeJob.details.experience}
                      </div>
                    </div>
                  )}
                  {activeJob.details.age && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 px-4 py-2.5">
                      <div className="sm:col-span-4 font-semibold text-slate-800">Age</div>
                      <div className="sm:col-span-8 text-slate-900">{activeJob.details.age}</div>
                    </div>
                  )}
                  {activeJob.details.postingLocation && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 px-4 py-2.5">
                      <div className="sm:col-span-4 font-semibold text-slate-800">Location</div>
                      <div className="sm:col-span-8 text-slate-900">
                        {activeJob.details.postingLocation}
                      </div>
                    </div>
                  )}
                  {activeJob.category && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 px-4 py-2.5">
                      <div className="sm:col-span-4 font-semibold text-slate-800">Job Category</div>
                      <div className="sm:col-span-8 text-slate-900">{activeJob.category}</div>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 px-4 py-2.5">
                    <div className="sm:col-span-4 font-semibold text-slate-800">Job Type</div>
                    <div className="sm:col-span-8 text-slate-900">{activeJob.jobType}</div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 px-4 py-2.5">
                    <div className="sm:col-span-4 font-semibold text-slate-800">Job Location</div>
                    <div className="sm:col-span-8 text-slate-900">{activeJob.location}</div>
                  </div>
                </div>

                {activeJob.details.summary?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {activeJob.details.responsibilities && activeJob.details.responsibilities.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <h3 className="font-semibold text-slate-900">Key Responsibilities</h3>
                    <ul className="space-y-1.5">
                      {activeJob.details.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9B56B7]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="border border-slate-200 bg-slate-50 p-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                Detailed job description and qualification criteria for{' '}
                <strong className="font-semibold text-slate-900">{activeJob.title}</strong> will be
                updated shortly.
              </div>
            )}

            {/* Apply for this position Form */}
            <div className="border-t border-slate-200 pt-5 space-y-4">
              <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                Apply for this position
              </h3>

              {applySubmitted ? (
                <div className="rounded-none border border-[#9B56B7]/40 bg-[#F7EFFB]/50 p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#9B56B7] shrink-0 mt-0.5" />
                    <div className="space-y-1 text-sm text-slate-700">
                      <div className="font-semibold text-slate-900">
                        Application submitted for {activeJob.title}
                      </div>
                      <p>
                        Thank you, {applyName}. Your CV ({applyResumeFile}) and application details
                        have been recorded. You may also send your CV directly to{' '}
                        <a
                          href={`mailto:hroffice@basavatarakam.org?subject=${encodeURIComponent(
                            `Application for ${activeJob.title} - ${applyName}`
                          )}&body=${encodeURIComponent(
                            `Position: ${activeJob.title}\nFull Name: ${applyName}\nEmail: ${applyEmail}\nPhone: ${applyPhone}\n\nCover Letter:\n${applyCoverLetter}`
                          )}`}
                          className="font-semibold text-[#9B56B7] hover:underline"
                        >
                          hroffice@basavatarakam.org
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleJobApplySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5 sm:col-span-2">
                      <label
                        htmlFor="apply-full-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Full Name <span className="text-[#9B56B7]">*</span>
                      </label>
                      <input
                        id="apply-full-name"
                        type="text"
                        required
                        value={applyName}
                        onChange={(e) => setApplyName(e.target.value)}
                        className="w-full rounded-none border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#9B56B7] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="apply-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Email <span className="text-[#9B56B7]">*</span>
                      </label>
                      <input
                        id="apply-email"
                        type="email"
                        required
                        value={applyEmail}
                        onChange={(e) => setApplyEmail(e.target.value)}
                        className="w-full rounded-none border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#9B56B7] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="apply-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Phone <span className="text-[#9B56B7]">*</span>
                      </label>
                      <input
                        id="apply-phone"
                        type="tel"
                        required
                        value={applyPhone}
                        onChange={(e) => setApplyPhone(e.target.value)}
                        className="w-full rounded-none border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#9B56B7] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label
                        htmlFor="apply-cover-letter"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Cover Letter <span className="text-[#9B56B7]">*</span>
                      </label>
                      <textarea
                        id="apply-cover-letter"
                        required
                        rows={3}
                        value={applyCoverLetter}
                        onChange={(e) => setApplyCoverLetter(e.target.value)}
                        className="w-full rounded-none border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#9B56B7] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label
                        htmlFor="apply-resume-file"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Upload CV/Resume <span className="text-[#9B56B7]">*</span>
                      </label>
                      <input
                        id="apply-resume-file"
                        type="file"
                        required
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => setApplyResumeFile(e.target.files?.[0]?.name ?? '')}
                        className="w-full rounded-none border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-700 file:mr-3 file:rounded-none file:border-0 file:bg-[#F7EFFB] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#9B56B7] hover:file:bg-[#9B56B7] hover:file:text-white cursor-pointer"
                      />
                      <p className="text-xs text-slate-500">Allowed Type(s): .pdf, .doc, .docx</p>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          required
                          checked={applyConsent}
                          onChange={(e) => setApplyConsent(e.target.checked)}
                          className="mt-1 h-4 w-4 accent-[#9B56B7] rounded-none shrink-0"
                        />
                        <span>
                          By using this form you agree with the storage and handling of your data by
                          this website. <span className="text-[#9B56B7]">*</span>
                        </span>
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-none bg-[#9B56B7] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8342A0] cursor-pointer"
                  >
                    Submit
                  </button>
                </form>
              )}
            </div>

            <div className="border-t border-slate-200 pt-4 space-y-2 text-xs sm:text-sm text-slate-700">
              <div className="font-semibold text-slate-900">For further details please contact:</div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                <span className="inline-flex flex-wrap items-center gap-1.5">
                  <Mail className="h-4 w-4 text-[#9B56B7] shrink-0" />
                  <a
                    href="mailto:hroffice@basavatarakam.org"
                    className="font-semibold text-[#9B56B7] hover:underline"
                  >
                    hroffice@basavatarakam.org
                  </a>
                  <span className="text-slate-400">/</span>
                  <a
                    href="mailto:career@basavatarakam.org"
                    className="font-semibold text-[#9B56B7] hover:underline"
                  >
                    career@basavatarakam.org
                  </a>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <PhoneCall className="h-4 w-4 text-[#9B56B7] shrink-0" />
                  <span>
                    040-2355 1235 Extn: <strong className="text-slate-900">2266</strong>
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
