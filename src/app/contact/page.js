import { Clock, Mail } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import TelemetryCard from '@/components/ui/TelemetryCard';
import ContactForm from '@/components/sections/ContactForm';
import FinalUnstopBanner from '@/components/sections/FinalUnstopBanner';
import { organizers, contactTopics, contactInfo } from '@/data/fallbackData';

export const metadata = {
  title: 'Pit Wall & Race Control',
  description: 'Contact the CodeHunt 2027 organisers: registration help, sponsorship, problem statements and press.',
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        sector="PIT WALL"
        title="Radio the"
        highlight="pit wall."
        lead="Questions about registration, problem statements or sponsorship? The race control team replies to every transmission."
        image="/assets/images/pit-wall.jpg"
      />

      <section className="section-pad" aria-label="Contact">
        <div className="container-race grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="mb-6 text-3xl italic">Send a transmission</h2>
            <ContactForm topics={contactTopics} mailTo={contactInfo.email} />
          </div>

          <aside aria-label="Race control team" className="space-y-6">
            <div>
              <h2 className="mb-6 text-3xl italic">Race control</h2>
              <ul className="space-y-3">
                {organizers.map((o) => (
                  <li key={o.id}>
                    <TelemetryCard padded={false}>
                      <div className="flex items-center gap-4 p-4 pl-6">
                        <span className="clip-slant flex h-12 w-14 shrink-0 items-center justify-center bg-racing font-orbitron text-lg font-black text-white">
                          {o.badge}
                        </span>
                        <div>
                          <h3 className="text-lg italic">{o.role}</h3>
                          <p className="text-sm text-ink-muted">{o.focus}</p>
                        </div>
                      </div>
                    </TelemetryCard>
                  </li>
                ))}
              </ul>
            </div>

            <div className="carbon p-5">
              <p className="flex items-center gap-3 text-ink-soft">
                <Mail className="h-5 w-5 shrink-0 text-drs" aria-hidden="true" />
                <span className="telemetry-text break-all text-sm">{contactInfo.email}</span>
              </p>
              <p className="mt-3 flex items-center gap-3 text-ink-soft">
                <Clock className="h-5 w-5 shrink-0 text-drs" aria-hidden="true" />
                <span className="text-sm">{contactInfo.responseTime}</span>
              </p>
            </div>
          </aside>
        </div>
      </section>

      <FinalUnstopBanner title="Ready to race?" />
    </>
  );
}
