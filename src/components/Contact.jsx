import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add logic to handle form submission, e.g., API call
    alert('Transmission sent successfully!');
    setFormData({ name: '', subject: '', email: '', message: '' }); // Reset form
  };

  return (
    <section className="py-32 px-8 max-w-7xl mx-auto" id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <span className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-6 block">Connect</span>
          <h2 className="text-6xl font-headline font-extrabold text-white mb-10 leading-tight">Let's build something resilient.</h2>
          <p className="text-on-surface-variant text-xl mb-14 max-w-md opacity-80 leading-relaxed">Currently open to architectural consultation and high-impact infrastructure projects globally.</p>
          <div className="flex gap-8">
            <a className="w-16 h-16 rounded-full glass-card flex items-center justify-center hover:bg-primary-container group transition-all duration-300 hover:scale-110" href="#">
              <span className="material-symbols-outlined group-hover:text-on-primary-container text-2xl" data-icon="link">link</span>
            </a>
            <a className="w-16 h-16 rounded-full glass-card flex items-center justify-center hover:bg-primary-container group transition-all duration-300 hover:scale-110" href="#">
              <span className="material-symbols-outlined group-hover:text-on-primary-container text-2xl" data-icon="terminal">terminal</span>
            </a>
            <a className="w-16 h-16 rounded-full glass-card flex items-center justify-center hover:bg-primary-container group transition-all duration-300 hover:scale-110" href="#">
              <span className="material-symbols-outlined group-hover:text-on-primary-container text-2xl" data-icon="alternate_email">alternate_email</span>
            </a>
          </div>
        </div>
        <div className="glass-card p-12 rounded-[2.5rem] border border-white/5 shadow-2xl">
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-outline mb-3 block font-bold" htmlFor="name">Name</label>
                <input
                  className="w-full bg-[#0e0e13] border-none rounded-2xl px-5 py-4 focus:ring-1 focus:ring-primary text-white placeholder:text-outline-variant/40"
                  placeholder="John Doe"
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-outline mb-3 block font-bold" htmlFor="subject">Subject</label>
                <input
                  className="w-full bg-[#0e0e13] border-none rounded-2xl px-5 py-4 focus:ring-1 focus:ring-primary text-white placeholder:text-outline-variant/40"
                  placeholder="Inquiry"
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-outline mb-3 block font-bold" htmlFor="email">Email Address</label>
              <input
                className="w-full bg-[#0e0e13] border-none rounded-2xl px-5 py-4 focus:ring-1 focus:ring-primary text-white placeholder:text-outline-variant/40"
                placeholder="john@example.com"
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-outline mb-3 block font-bold" htmlFor="message">Message</label>
              <textarea
                className="w-full bg-[#0e0e13] border-none rounded-2xl px-5 py-4 focus:ring-1 focus:ring-primary text-white placeholder:text-outline-variant/40 resize-none"
                placeholder="How can I assist?"
                rows="5"
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-5 rounded-2xl shadow-xl shadow-blue-900/10 active:scale-[0.98] transition-all" type="submit">
              Send Transmission
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;