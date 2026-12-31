'use client';
import Hero from '@/components/Hero';
import NeodawnSection from '@/components/NeodawnSection';
import { HomePageProps } from '@/shared/interfaces';

const HomePage = ({ profile, techStack }: HomePageProps) => {
  return (
    <>
      <Hero profile={profile} techStack={techStack} />
      <NeodawnSection />
    </>
  );
};

export default HomePage;
