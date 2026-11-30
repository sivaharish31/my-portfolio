import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { FileText, ExternalLink, Download, CheckCircle2 } from "lucide-react";
import { MaskedHeading, Magnetic, SectionWatermark } from "./MotionPrimitives";

const RESUME_PATH = "/Sivaharish_Resume.pdf";
const RESUME_FILENAME = "Sivaharish_Resume.pdf";

export function Resume() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="resume"
      ref={ref}
      className="py-16 sm:py-20 md:py-24 bg-slate-50/70 dark:bg-slate-950/60 relative overflow-hidden border-y border-slate-200/60 dark:border-slate-800/80 transition-colors duration-300"
      aria-labelledby="resume-heading"
    >
      <SectionWatermark text="10 // RESUME" align="left" direction="right" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10 min-w-0">
        {/* Section Header + Primary Actions */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="mb-3"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/70 uppercase">
                <FileText className="w-3.5 h-3.5" />
                Curriculum Vitae
              </span>
            </motion.div>

            <h2
              id="resume-heading"
              className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15] break-words"
            >
              <MaskedHeading>My Resume</MaskedHeading>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl"
            >
              Explore my education, technical skills, projects, and open-source contributions.
            </motion.p>
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Magnetic strength={0.22}>
              <motion.a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="relative inline-flex items-center gap-2 px-5 sm:px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 text-xs sm:text-sm font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer group overflow-hidden"
              >
                <span className="relative z-10">View Resume</span>
                <ExternalLink className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                <span
                  className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-500/20 to-purple-600/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"
                  aria-hidden="true"
                />
              </motion.a>
            </Magnetic>

            <Magnetic strength={0.22}>
              <motion.a
                href={RESUME_PATH}
                download={RESUME_FILENAME}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 bg-white hover:bg-slate-100 text-slate-900 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer group"
              >
                <Download className="w-4 h-4 text-blue-600 dark:text-blue-400 group-hover:translate-y-0.5 transition-transform" />
                <span>Download Resume</span>
              </motion.a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Embedded PDF Preview Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-[0_18px_50px_rgba(15,23,42,0.06)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.45)] overflow-hidden"
        >
          {/* Document Frame Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-slate-50/90 dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/70 flex items-center justify-center flex-shrink-0">
                <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </span>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate">
                  {RESUME_FILENAME}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                  PDF Document · Interactive Preview
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70">
                <CheckCircle2 className="w-3 h-3" />
                Latest Version
              </span>
              <a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
                aria-label="Open resume PDF in a new tab"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Open</span>
              </a>
              <a
                href={RESUME_PATH}
                download={RESUME_FILENAME}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
                aria-label="Download resume PDF"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Save</span>
              </a>
            </div>
          </div>

          {/* Responsive PDF Viewer with Built-in Fallback */}
          <div className="relative bg-slate-100 dark:bg-slate-950">
            <object
              data={`${RESUME_PATH}#view=FitH`}
              type="application/pdf"
              aria-label="Sivaharish Resume PDF Preview"
              className="w-full h-[460px] sm:h-[620px] lg:h-[740px] block"
            >
              {/* Fallback UI if browser/device does not support inline PDF embedding */}
              <div className="flex flex-col items-center justify-center text-center px-6 py-16 sm:py-24 bg-slate-50 dark:bg-slate-950">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/70 flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                  Inline PDF preview is unavailable on this browser
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mb-6">
                  Open the resume directly in a new tab or download the PDF file to view it in your device&apos;s reader.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={RESUME_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                  >
                    <span>View Resume</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={RESUME_PATH}
                    download={RESUME_FILENAME}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold shadow-xs transition-colors"
                  >
                    <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </object>
          </div>

          {/* Always-Accessible Fallback Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 bg-slate-50/80 dark:bg-slate-900/80 border-t border-slate-200/70 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
            <span>Having trouble viewing the embedded preview?</span>
            <div className="flex items-center gap-4">
              <a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
              >
                Open in new tab
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={RESUME_PATH}
                download={RESUME_FILENAME}
                className="font-semibold text-slate-800 dark:text-slate-200 hover:underline inline-flex items-center gap-1"
              >
                Download PDF
                <Download className="w-3 h-3" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
