
import React from 'react';
import About from '@/components/About';
import ConferenceHighlights from '@/components/ConferenceHighlights';
import ConferenceTracks from '@/components/ConferenceTracks';
import ImportantDatesSection from '@/components/ImportantDatesSection';
import Footer from '@/components/Footer';
import ImageCarousel from '@/components/ImageCarousel';
import IndexingSection from '@/components/IndexingSection';
import AssociatedPartners from '@/components/AssociatedPartners';
import KeynoteSpeakers from '@/components/KeynoteSpeakers';

const Index: React.FC = () => {
  const carouselImages = [
    { src: "/lovable-uploads/pic1.jpg", alt: "University of Essex Campus" },
    { src: "/lovable-uploads/pic2.jpg", alt: "University of Essex Building" },
    { src: "/lovable-uploads/pic3.jpg", alt: "University of Essex Entrance" },
    { src: "/lovable-uploads/pic4.jpeg", alt: "Aerial view of University of Essex" },
    { src: "/lovable-uploads/pic5.avif", alt: "University of Essex campus with students" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <section className="w-full bg-red-700 px-4 py-4 text-center text-white" aria-label="Paper registration closed notice">
        <p className="font-graphik text-lg font-bold md:text-xl">
          Paper Registration for ICICCDS 2027 is now officially CLOSED.
        </p>
        <p className="mt-1 font-graphik text-sm md:text-base">
          Kindly note that paper registration is no longer being accepted. Please do not attempt to register your paper at this stage.
        </p>
      </section>
      <ImageCarousel images={carouselImages} />
      <IndexingSection />
      <About />
      <ConferenceHighlights />
      <ConferenceTracks />
      <ImportantDatesSection />
      <KeynoteSpeakers />
      {/* <AssociatedPartners/> */}
      <Footer />
    </div>
  );
};


export default Index;
