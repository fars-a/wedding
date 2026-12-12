import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CalendarPlus,
  ChevronDown,
  Clock,
  MapPin,
  Shirt,
  Sparkles,
} from 'lucide-react';
import { weddingConfig, type WeddingEvent } from '../../config/weddingConfig';

function downloadEventIcs(event: WeddingEvent) {
  const formatIcsDate = (iso: string) =>
    new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DrNazrinAndShamnaz//KeralaMuslimWedding//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}-nazrin-shamnaz-wedding@local`,
    `DTSTAMP:${formatIcsDate(new Date().toISOString())}`,
    `DTSTART:${formatIcsDate(event.startIso)}`,
    `DTEND:${formatIcsDate(event.endIso)}`,
    `SUMMARY:${event.title} — ${weddingConfig.bride.shortName} & ${weddingConfig.groom.shortName}`,
    `DESCRIPTION:${event.description}`,
    `LOCATION:${event.venue}, ${event.address}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-${weddingConfig.bride.shortName.toLowerCase()}-${weddingConfig.groom.shortName.toLowerCase()}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const EventsTimeline: React.FC<{
  onNotify?: (msg: string) => void;
}> = ({ onNotify }) => {
  const [expandedId, setExpandedId] = useState<string>(
    weddingConfig.events[0]?.id ?? ''
  );

  const toggleEvent = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="events"
      className="relative z-10 scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#5C715F] uppercase">
            Wedding Itinerary
          </p>
          <h2 className="mt-2 font-serif-luxury text-3xl font-semibold text-[#3B2F2F] sm:text-5xl">
            Celebration Events
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#6E5D5B]">
            Select any ceremony below to view timing, venue details, cultural
            highlights, and calendar reminders.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative mt-12 space-y-5 before:absolute before:top-6 before:bottom-6 before:left-5 before:hidden before:w-px before:bg-gradient-to-b before:from-[#C5A059]/20 before:via-[#C5A059]/60 before:to-[#C5A059]/20 sm:before:block">
          {weddingConfig.events.map((event, index) => {
            const isOpen = expandedId === event.id;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="relative sm:pl-14"
              >
                {/* Timeline Blossom Node */}
                <div
                  aria-hidden="true"
                  className={`absolute top-7 left-2.5 hidden h-5 w-5 items-center justify-center rounded-full border-2 transition sm:flex ${
                    isOpen
                      ? 'border-[#C5A059] bg-[#E8B4BC]'
                      : 'border-[#C5A059]/60 bg-[#FFFDF9]'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9E7B3B]" />
                </div>

                <div
                  className={`ivory-card overflow-hidden rounded-2xl transition-all duration-300 ${
                    isOpen ? 'ring-1 ring-[#C5A059]/55' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleEvent(event.id)}
                    aria-expanded={isOpen}
                    aria-controls={`event-panel-${event.id}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-[#FAF4EB]/70 sm:px-7 sm:py-6"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-[#F2D7D9]/55 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-[#8F4E59] uppercase">
                        {event.date}
                      </span>
                      <h3 className="mt-2 font-serif-luxury text-2xl font-semibold text-[#3B2F2F] sm:text-3xl">
                        {event.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#6E5D5B]">
                        {event.subtitle} • {event.time}
                      </p>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A059]/45 bg-[#FFFDF9] text-[#9E7B3B] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-[#FAF2E5]' : ''
                      }`}
                    >
                      <ChevronDown className="h-5 w-5" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`event-panel-${event.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#C5A059]/25 bg-[#FFFDF9]/70 px-5 pt-5 pb-6 sm:px-7 sm:pb-7">
                          <p className="text-sm leading-relaxed text-[#5C4947]">
                            {event.description}
                          </p>

                          <div className="mt-5 grid gap-3 sm:grid-cols-2">
                            <div className="flex items-start gap-2.5 rounded-xl bg-[#FAF5EE] p-3.5">
                              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                              <div>
                                <div className="text-[11px] font-semibold tracking-wider text-[#9E7B3B] uppercase">
                                  Date &amp; Time
                                </div>
                                <div className="text-sm font-medium text-[#3B2F2F]">
                                  {event.date}
                                </div>
                                <div className="flex items-center gap-1 text-xs text-[#6E5D5B]">
                                  <Clock className="h-3 w-3" />
                                  <span>{event.time}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-start gap-2.5 rounded-xl bg-[#FAF5EE] p-3.5">
                              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                              <div>
                                <div className="text-[11px] font-semibold tracking-wider text-[#9E7B3B] uppercase">
                                  Venue
                                </div>
                                <div className="text-sm font-medium text-[#3B2F2F]">
                                  {event.venue}
                                </div>
                                <div className="text-xs text-[#6E5D5B]">
                                  {event.address}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#C5A059]/20 pt-4">
                            <div className="space-y-1.5">
                              <div className="flex items-center gap-2 text-xs text-[#5C715F]">
                                <Shirt className="h-3.5 w-3.5" />
                                <span className="font-medium">
                                  Attire: {event.attire}
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-2 pt-1">
                                {event.highlights.map((item) => (
                                  <span
                                    key={item}
                                    className="inline-flex items-center gap-1 rounded-full border border-[#9CAF9E]/45 bg-[#9CAF9E]/15 px-3 py-1 text-xs text-[#4C5F4F]"
                                  >
                                    <Sparkles className="h-3 w-3 text-[#C5A059]" />
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                downloadEventIcs(event);
                                onNotify?.(
                                  `Calendar invite downloaded for ${event.title}.`
                                );
                              }}
                              className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/55 bg-[#FFFDF9] px-4 py-2 text-xs font-semibold tracking-wider text-[#9E7B3B] uppercase transition hover:bg-[#FAF2E5]"
                            >
                              <CalendarPlus className="h-3.5 w-3.5" />
                              <span>Add to Calendar</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
