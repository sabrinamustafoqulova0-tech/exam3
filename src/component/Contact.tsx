import React from 'react';

const ContactPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 font-sans">
      <nav className="text-sm text-gray-500 mb-10">
        <span>Home</span> / <span className="text-black font-medium">Contact</span>
      </nav>

      <div className="flex flex-col md:flex-row gap-8">
        
        <div className="w-full md:w-[350px] shadow-md rounded-sm p-8 border border-gray-100">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-red-500 p-3 rounded-full text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg">Call To Us</h3>
            </div>
            <p className="text-sm mb-2">We are available 24/7, 7 days a week.</p>
            <p className="text-sm font-medium">Phone: +8801611112222</p>
          </div>

          <hr className="my-8 border-gray-300" />

          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-red-500 p-3 rounded-full text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg">Write To Us</h3>
            </div>
            <p className="text-sm mb-4">Fill out our form and we will contact you within 24 hours.</p>
            <p className="text-sm mb-2">Emails: customer@exclusive.com</p>
            <p className="text-sm">Emails: support@exclusive.com</p>
          </div>
        </div>

        <div className="w-full md:w-2/3 shadow-md rounded-sm p-8 border border-gray-100">
          <form className="flex flex-col h-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <input 
                type="text" 
                placeholder="Name" 
                className="p-[10px] border-2"
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="p-[10px] border-2"
              />
              <input 
                type="text" 
                placeholder="Phone" 
                className="p-[10px] border-2"
              />
            </div>
            
            <textarea 
              placeholder="Your Message" 
              rows={8}
              className="p-[10px] border-2"
            />

            <div className="flex justify-end">
              <button 
                type="submit" 
                className="bg-red-500 text-white px-10 py-4 rounded-sm mt-[30px]"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;