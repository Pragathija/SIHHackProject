import React from "react";

export default function Home(){
  return (
    <section className="space-y-6">
      <div className="card flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1">
          <h2 className="text-3xl font-extrabold text-aqua-700">Telemedicine made simple</h2>
          <p className="mt-2 text-gray-600">Schedule appointments, message doctors, and join video calls — this starter template gets you up and running quickly.</p>
          <div className="mt-4 flex gap-3">
            <a className="px-5 py-2 rounded-lg bg-aqua-600 text-white" href="#">Get Started</a>
            <a className="px-5 py-2 rounded-lg border border-aqua-200" href="#">Learn more</a>
          </div>
        </div>
        <div className="w-full md:w-80">
          <div className="bg-gradient-to-tr from-aqua-50 to-white rounded-xl p-4">
            <img src="https://via.placeholder.com/320x220.png?text=Doctor+Call" alt="placeholder" className="rounded-lg shadow-sm" />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="font-bold text-lg text-aqua-700">Book Appointment</h3>
          <p className="text-sm text-gray-600 mt-2">Find and book a doctor in minutes.</p>
        </div>
        <div className="card">
          <h3 className="font-bold text-lg text-aqua-700">Video Consult</h3>
          <p className="text-sm text-gray-600 mt-2">Secure, one-click video calls.</p>
        </div>
        <div className="card">
          <h3 className="font-bold text-lg text-aqua-700">Records</h3>
          <p className="text-sm text-gray-600 mt-2">Simple patient records & notes.</p>
        </div>
      </div>
    </section>
  );
}
