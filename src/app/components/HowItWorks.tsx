import { Upload, Settings, Rocket } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    number: '01',
    title: 'Connect Your Data',
    description: 'Import your existing data or start fresh with our intuitive setup wizard.'
  },
  {
    icon: Settings,
    number: '02',
    title: 'Configure & Customize',
    description: 'Tailor the platform to your needs with flexible configuration options.'
  },
  {
    icon: Rocket,
    number: '03',
    title: 'Launch & Scale',
    description: 'Go live instantly and scale effortlessly as your business grows.'
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4">How It Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Get started in minutes with our simple three-step process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="inline-flex w-16 h-16 bg-blue-600 rounded-2xl items-center justify-center mb-6 shadow-lg shadow-blue-600/20">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-blue-600 font-semibold mb-3">{step.number}</div>
                  <h3 className="mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-blue-200 to-transparent" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
