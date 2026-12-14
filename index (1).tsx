import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Sparkles,
  ChevronDown,
  Music2,
  Trophy,
  Users,
  BookOpen,
} from "lucide-react";
import { schoolQuery } from "@/lib/school-query";
import {
  media,
  EventFeature,
  AboutPreview,
  Academics,
  Gallery,
  AdmissionBanner,
} from "@/components/school";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Karpagam School | Learn • Grow • Excel" },
      {
        name: "description",
        content:
          "Discover Karpagam Matric Higher Secondary School and our Annual Day Celebration 2026 in Tamil Nadu.",
      },
      { property: "og:title", content: "Karpagam School — Annual Day 2026" },
      { property: "og:description", content: "Inspiring excellence, celebrating achievements." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: media.annual },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: media.annual },
    ],
  }),
  component: Home,
});
function Home() {
  const {
    data: { settings: s, announcements },
  } = useSuspenseQuery(schoolQuery());
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={media.annual}
          alt="Illustrative Annual Day cultural performance with golden stage lights"
          fetchPriority="high"
          width="1792"
          height="1008"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="hero-eyebrow">
            <span /> A LEGACY OF LEARNING. A CELEBRATION OF LIFE.
          </span>
          <h1>
            Inspiring Excellence.
            <br />
            Celebrating
            <br />
            <em>Achievements.</em>
          </h1>
          <div className="hero-rule" />
          <span className="hero-event">{s.event_title}</span>
          <p>A Grand Celebration of Talent, Dreams &amp; Excellence.</p>
          <div className="hero-actions">
            <Link to="/events" className="button gold">
              Explore Event <ArrowRight size={17} />
            </Link>
            <Link to="/about" className="button glass">
              Learn More <ArrowRight size={17} />
            </Link>
          </div>
          <div className="hero-meta">
            <span>
              <CalendarDays size={15} />
              {s.date_confirmed && s.event_date
                ? new Date(s.event_date).toLocaleDateString("en-IN")
                : "December 2026"}
              <small>{s.date_confirmed ? "Confirmed" : "Date to be announced"}</small>
            </span>
            <i />
            <span>
              <MapPin size={15} />
              {s.venue}
              <small>{s.venue_confirmed ? "Confirmed" : "Subject to confirmation"}</small>
            </span>
          </div>
        </div>
        <div className="hero-side">TALENT. DREAMS. EXCELLENCE.</div>
        <a href="#annual-day" className="scroll-cue">
          <ChevronDown size={16} />
          <span>DISCOVER MORE</span>
        </a>
        <span className="image-credit">Illustrative celebration image</span>
      </section>
      <div className="values-strip">
        {[
          [BookOpen, "Inspired Learning"],
          [Music2, "Extraordinary Talent"],
          [Trophy, "Celebrating Excellence"],
          [Users, "One School. One Family."],
        ].map(([Icon, text]) => {
          const I = Icon as typeof BookOpen;
          return (
            <span key={String(text)}>
              <I size={21} />
              {String(text)}
            </span>
          );
        })}
      </div>
      {announcements.length > 0 && (
        <div className="announcement-strip">
          <Sparkles size={16} />
          <strong>{announcements[0]?.title}</strong>
          <span>{announcements[0]?.body}</span>
        </div>
      )}
      <EventFeature />
      <AboutPreview />
      <Academics compact />
      <Gallery preview />
      <AdmissionBanner />
    </>
  );
}
