import React from 'react';
import { Laptop, Cloud, Globe, CreditCard, Activity, ShoppingBag, Rocket } from 'lucide-react';

export default function Industries() {
  return (
    <section className="industries overflow-hidden" id="industries">
        <div className="container">
            <h2 className="text-center mb-4">Industry Expertise</h2>
        </div>
        <div className="marquee-container">
            <div className="marquee">
                <div className="marquee-content">
                    <div className="industry-badge"><Laptop size={20} /> Technology</div>
                    <div className="industry-badge"><Cloud size={20} /> SaaS</div>
                    <div className="industry-badge"><Globe size={20} /> GCC</div>
                    <div className="industry-badge"><CreditCard size={20} /> Fintech</div>
                    <div className="industry-badge"><Activity size={20} /> Healthcare</div>
                    <div className="industry-badge"><ShoppingBag size={20} /> Consumer</div>
                    <div className="industry-badge"><Rocket size={20} /> Startups</div>
                    
                    <div className="industry-badge"><Laptop size={20} /> Technology</div>
                    <div className="industry-badge"><Cloud size={20} /> SaaS</div>
                    <div className="industry-badge"><Globe size={20} /> GCC</div>
                    <div className="industry-badge"><CreditCard size={20} /> Fintech</div>
                    <div className="industry-badge"><Activity size={20} /> Healthcare</div>
                    <div className="industry-badge"><ShoppingBag size={20} /> Consumer</div>
                    <div className="industry-badge"><Rocket size={20} /> Startups</div>
                </div>
            </div>
        </div>
    </section>
  );
}
