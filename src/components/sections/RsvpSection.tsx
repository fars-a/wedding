import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { WatercolorFloralCorner } from '../decor/WatercolorFloral';

type AttendanceOption = 'attending' | 'declining';

interface RsvpFormState {
  guestName: string;
  guestCount: number;
  attendance: AttendanceOption;
  wishes: string;
}

interface FormErrors {
  guestName?: string;
  guestCount?: string;
}

export const RsvpSection: React.FC = () => {
  const [form, setForm] = useState<RsvpFormState>({
    guestName: '',
    guestCount: 2,
    attendance: 'attending',
    wishes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<RsvpFormState | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.guestName.trim() || form.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter your full name (at least 2 characters).';
    }
    if (
      form.attendance === 'attending' &&
      (!Number.isFinite(form.guestCount) || form.guestCount < 1 || form.guestCount > 15)
    ) {
      nextErrors.guestCount = 'Please enter between 1 and 15 guests.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedData({
      ...form,
      guestName: form.guestName.trim(),
      guestCount: form.attendance === 'attending' ? form.guestCount : 0,
      wishes: form.wishes.trim(),
    });
  };

  const buildWhatsappMessage = (data: RsvpFormState) => {
    const statusText =
      data.attendance === 'attending'
        ? `Joyfully Attending (${data.guestCount} ${data.guestCount === 1 ? 'guest' : 'guests'})`
        : 'Regretfully Unable to Attend';

    const lines = [
      `Assalamu Alaikum!`,
      `RSVP for the Nikah of ${weddingConfig.bride.shortName} & ${weddingConfig.groom.shortName} (${weddingConfig.ceremony.displayDate}):`,
      ``,
      `• Guest Name: ${data.guestName}`,
      `• Attendance: ${statusText}`,
    ];

    if (data.wishes) {
      lines.push(`• Warm Wishes & Du'a: "${data.wishes}"`);
    }

    lines.push(``, `BarakAllahu Feekum!`);
    return lines.join('\n');
  };

  const handleReset = () => {
    setSubmittedData(null);
    setErrors({});
  };

  const whatsappUrl = submittedData
    ? `https://wa.me/${weddingConfig.rsvp.whatsappNumber}?text=${encodeURIComponent(
        buildWhatsappMessage(submittedData)
      )}`
    : '#';

  return (
    <section
      id="rsvp"
      className="relative z-10 scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#5C715F] uppercase">
            Respond With Grace
          </p>
          <h2 className="mt-2 font-serif-luxury text-3xl font-semibold text-[#3B2F2F] sm:text-5xl">
            RSVP
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#6E5D5B]">
            {weddingConfig.rsvp.deadlineText}. Your response stays completely
            private in your browser until you choose to send it via WhatsApp.
          </p>
        </motion.div>

        <div className="ivory-card relative mt-10 overflow-hidden rounded-3xl p-6 sm:p-10">
          <WatercolorFloralCorner
            position="top-left"
            className="absolute -top-5 -left-5 h-28 w-28 opacity-45"
          />
          <WatercolorFloralCorner
            position="bottom-right"
            className="absolute -right-5 -bottom-5 h-28 w-28 opacity-45"
          />

          <AnimatePresence mode="wait">
            {!submittedData ? (
              <motion.form
                key="rsvp-form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                onSubmit={handleSubmit}
                noValidate
                className="relative z-10 space-y-6"
              >
                {/* Guest Name */}
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-semibold tracking-wider text-[#5C4947] uppercase"
                  >
                    Guest Name <span className="text-[#C98690]">*</span>
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    value={form.guestName}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, guestName: e.target.value }));
                      if (errors.guestName) {
                        setErrors((prev) => ({ ...prev, guestName: undefined }));
                      }
                    }}
                    placeholder="e.g., Hassan & Family"
                    aria-invalid={Boolean(errors.guestName)}
                    className="mt-2 w-full rounded-xl border border-[#C5A059]/40 bg-[#FFFDF9] px-4 py-3 text-sm text-[#3B2F2F] placeholder-[#A2938E] transition focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/25 focus:outline-none"
                  />
                  {errors.guestName && (
                    <p role="alert" className="mt-1.5 text-xs text-[#A94452]">
                      {errors.guestName}
                    </p>
                  )}
                </div>

                {/* Attendance Confirmation */}
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-[#5C4947] uppercase">
                    Attendance Confirmation
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-sm transition ${
                        form.attendance === 'attending'
                          ? 'border-[#C5A059] bg-[#FAF2E4] font-medium text-[#3B2F2F] shadow-sm'
                          : 'border-[#C5A059]/30 bg-[#FFFDF9] text-[#6E5D5B] hover:border-[#C5A059]/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="attendance"
                        value="attending"
                        checked={form.attendance === 'attending'}
                        onChange={() =>
                          setForm((prev) => ({ ...prev, attendance: 'attending' }))
                        }
                        className="accent-[#C5A059]"
                      />
                      <span>Joyfully Attending, Insha’Allah</span>
                    </label>

                    <label
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-sm transition ${
                        form.attendance === 'declining'
                          ? 'border-[#C5A059] bg-[#F7ECEE] font-medium text-[#3B2F2F] shadow-sm'
                          : 'border-[#C5A059]/30 bg-[#FFFDF9] text-[#6E5D5B] hover:border-[#C5A059]/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="attendance"
                        value="declining"
                        checked={form.attendance === 'declining'}
                        onChange={() =>
                          setForm((prev) => ({ ...prev, attendance: 'declining' }))
                        }
                        className="accent-[#C98690]"
                      />
                      <span>Sending Warm Du’as From Afar</span>
                    </label>
                  </div>
                </div>

                {/* Number of Guests */}
                {form.attendance === 'attending' && (
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#5C4947] uppercase"
                    >
                      <Users className="h-3.5 w-3.5 text-[#C5A059]" />
                      <span>Number of Guests</span>
                    </label>
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            guestCount: Math.max(1, prev.guestCount - 1),
                          }))
                        }
                        aria-label="Decrease number of guests"
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C5A059]/45 bg-[#FFFDF9] text-lg font-medium text-[#3B2F2F] hover:bg-[#FAF2E4]"
                      >
                        −
                      </button>
                      <input
                        id="rsvp-guests"
                        type="number"
                        min={1}
                        max={15}
                        value={form.guestCount}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            guestCount: Number(e.target.value),
                          }))
                        }
                        className="h-11 w-24 rounded-xl border border-[#C5A059]/40 bg-[#FFFDF9] text-center text-sm font-semibold text-[#3B2F2F] focus:border-[#C5A059] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            guestCount: Math.min(15, prev.guestCount + 1),
                          }))
                        }
                        aria-label="Increase number of guests"
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C5A059]/45 bg-[#FFFDF9] text-lg font-medium text-[#3B2F2F] hover:bg-[#FAF2E4]"
                      >
                        +
                      </button>
                    </div>
                    {errors.guestCount && (
                      <p role="alert" className="mt-1.5 text-xs text-[#A94452]">
                        {errors.guestCount}
                      </p>
                    )}
                  </div>
                )}

                {/* Optional Wishes */}
                <div>
                  <label
                    htmlFor="rsvp-wishes"
                    className="block text-xs font-semibold tracking-wider text-[#5C4947] uppercase"
                  >
                    Optional Wishes / Arrival Note
                  </label>
                  <textarea
                    id="rsvp-wishes"
                    rows={3}
                    value={form.wishes}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, wishes: e.target.value }))
                    }
                    placeholder="Share a warm blessing, Du’a, or arrival note for the families..."
                    className="mt-2 w-full rounded-xl border border-[#C5A059]/40 bg-[#FFFDF9] px-4 py-3 text-sm text-[#3B2F2F] placeholder-[#A2938E] transition focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/25 focus:outline-none"
                  />
                </div>

                <div className="pt-1 text-center">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B88F46] via-[#C5A059] to-[#B88F46] px-8 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#FFFDF9] uppercase shadow-md transition hover:brightness-105 active:scale-[0.98]"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Prepare RSVP Message</span>
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="rsvp-thanks"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="relative z-10 space-y-6 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#9CAF9E]/25 text-[#4C6550]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>

                <div>
                  <h3 className="font-serif-luxury text-3xl font-semibold text-[#3B2F2F]">
                    JazakAllahu Khayran, {submittedData.guestName}!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#5C4947]">
                    Thank you for responding. Your personalized WhatsApp RSVP
                    message is ready below—click the button whenever you would
                    like to send it to the family.
                  </p>
                </div>

                {/* Message Preview */}
                <div className="mx-auto max-w-lg rounded-2xl border border-[#C5A059]/35 bg-[#FFFDF9] p-4 text-left shadow-inner">
                  <div className="mb-2 text-[10px] font-semibold tracking-widest text-[#9E7B3B] uppercase">
                    Personalized WhatsApp Preview
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#3B2F2F]">
                    {buildWhatsappMessage(submittedData)}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#258C55] px-7 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#FFFDF9] uppercase shadow-md transition hover:bg-[#1E7546]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/55 bg-[#FFFDF9] px-5 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#5C4947] uppercase transition hover:bg-[#FAF2E4]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Edit RSVP</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
