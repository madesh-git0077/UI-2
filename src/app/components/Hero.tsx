import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="bg-gradient-to-b from-gray-50 to-white py-24">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="mb-6">
            Transform Your Workflow with AI-Powered Solutions
          </h1>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Streamline your business operations and boost productivity with our cutting-edge technology platform. Built for teams that move fast.
          </p>
          <button className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
