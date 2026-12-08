import PageHeader from '@/components/ui/PageHeader';
import GarageConfigurator from '@/components/sections/GarageConfigurator';
import { archetypes } from '@/data/fallbackData';

export const metadata = {
  title: 'Paddock Garage',
  description:
    'Build your CodeHunt 2027 driver identity: pick a name, number, racing class and livery, then download your shareable Paddock Pass. No account required.',
};

export default function GaragePage() {
  return (
    <>
      <PageHeader
        sector="PADDOCK GARAGE"
        title="Build your"
        highlight="machine."
        lead="Name your driver, choose a number and class, paint the car and download your Paddock Pass. Everything happens in your browser. No login, no signup."
        image="/assets/images/pit-wall.jpg"
      />
      <GarageConfigurator archetypes={archetypes} />
    </>
  );
}
