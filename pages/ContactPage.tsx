
import React from 'react';

const ContactPage: React.FC = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-white">Contact Us</h1>
                <p className="mt-2 text-lg text-gray-300">We're here to help. Reach out to us with any questions.</p>
            </div>

            <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden lg:grid lg:grid-cols-3 lg:gap-8">
                {/* Contact Info */}
                <div className="p-8 lg:col-span-1">
                    <h2 className="text-2xl font-bold mb-6">Our Information</h2>
                    <div className="space-y-6 text-gray-300">
                        <div>
                            <h3 className="font-semibold text-white">Address</h3>
                            <p>123 Performance Lane<br/>Metropolis, ST 90210</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-white">Phone</h3>
                            <p>(555) 123-4567</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-white">Email</h3>
                            <p>sales@quantumauto.com</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-white">Operating Hours</h3>
                            <p>Mon - Fri: 9:00 AM - 7:00 PM</p>
                            <p>Sat: 10:00 AM - 6:00 PM</p>
                            <p>Sun: Closed</p>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="p-8 lg:col-span-2">
                    <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
                    <form className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" placeholder="Your Name" className="w-full bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                            <input type="email" placeholder="Your Email" className="w-full bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                        </div>
                         <input type="text" placeholder="Subject" className="w-full bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"/>
                        <textarea placeholder="Your Message" rows={6} className="w-full bg-gray-700 p-3 rounded-md border border-gray-600 focus:ring-blue-500 focus:border-blue-500"></textarea>
                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition-colors">Send Message</button>
                    </form>
                </div>
            </div>

            {/* Map */}
            <div className="mt-12">
                <h2 className="text-2xl font-bold text-center mb-6">Find Us Here</h2>
                <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.719702228227!2d-118.4013494848525!3d34.05118468060666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d34407b9%3A0x2a17f2c6f1f4b5a0!2sBeverly%20Hills%2C%20CA%2090210!5e0!3m2!1sen!2sus!4v1615852654859!5m2!1sen!2sus"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        className="filter grayscale invert brightness-90 contrast-125"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
