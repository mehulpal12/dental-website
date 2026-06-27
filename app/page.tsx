import Navigation from '@/components/navigation';
import Hero from '@/components/hero';
import WhyDentist from '@/components/why-dentist';
import Services from '@/components/services';
import WhyChooseUs from '@/components/why-choose-us';
import Milestone from '@/components/milestone';
import Doctors from '@/components/doctors';
import Blog from '@/components/blog';
import Appointment from '@/components/appointment';
import Footer from '@/components/footer';

export const metadata = {
  title: 'Dr. Dental - Premium Dental Clinic',
  description: 'Experience world-class dental care at Dr. Dental Clinic. Expert dentists, modern facilities, and compassionate care.',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function Page() {
  return (
    <main className="w-full bg-background">
      <Navigation />
      <Hero />
      <WhyDentist />
      <Services />
      <WhyChooseUs />
      <Milestone />
      <Doctors />
      <Blog />
      <Appointment />
      <Footer />
    </main>
  );
}
