import Head from 'next/head';
import Layout from '../components/Layout';
import HeroSection from '../components/HeroSection';
import SpecsSection from '../components/SpecsSection';
import PricingSection from '../components/PricingSection';

export default function Home() {
  return (
    <>
      <Head>
        <title>ASUS ROG Strix SCAR 18 | Engineered Beyond Limits</title>
        <meta name="description" content="Desktop-class performance reimagined for the next generation of gaming. Experience the new ASUS ROG Strix SCAR 18 (2025)." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <Layout>
        <HeroSection />
        <SpecsSection />
        <PricingSection />
      </Layout>
    </>
  );
}
