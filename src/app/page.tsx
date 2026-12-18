'use client';

import React, { useState } from 'react';
import { LoadingScreen } from '@/components/loader/LoadingScreen';
import { Navbar } from '@/components/navigation/Navbar';
import { Hero } from '@/components/hero/Hero';
import { About } from '@/components/about/About';
import { Stack } from '@/components/stack/Stack';
import { Projects } from '@/components/projects/Projects';
import { Experience } from '@/components/experience/Experience';
import { Activity } from '@/components/activity/Activity';
import { Events } from '@/components/events/Events';
import { Certifications } from '@/components/certifications/Certifications';
import { Contact } from '@/components/contact/Contact';
import { Footer } from '@/components/footer/Footer';

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <LoadingScreen onLoadingComplete={() => setLoaded(true)} />
      <Navbar />
      <main className={`flex-1 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <Hero isLoaded={loaded} />
        <About />
        <Stack />
        <Projects />
        <Experience />
        <Activity />
        <Events />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
