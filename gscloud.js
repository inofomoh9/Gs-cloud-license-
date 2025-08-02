import React, { useState } from "react";

export default function GSCloudLicensePage() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-black text-white p-6">
      <div className="max-w-5xl mx-auto space-y-10">
        <h1 className="text-5xl font-bold text-center">GS Cloud License Portal</h1>
        <p className="text-center text-xl text-gray-300">
          Africa's Offline + Online Cloud Infrastructure — built by Inofomoh Abdulshakur
        </p>

        <div className="bg-white/10 backdrop-blur-lg border-white/10 p-6 rounded-xl space-y-4">
          <h2 className="text-3xl font-bold">📦 License Tiers</h2>
          <ul className="space-y-2">
            <li><strong>Startup License:</strong> ₦25 Million – For tech startups & devs</li>
            <li><strong>Enterprise License:</strong> ₦100 Million – For banks, fintechs, telcos</li>
            <li><strong>Government License:</strong> ₦2 Billion – Full national infrastructure</li>
            <li><strong>Africa License:</strong> ₦30 Billion – Full continental rights</li>
            <li><strong>Full IP (optional):</strong> ₦500 Billion – Full permanent ownership</li>
          </ul>
          <a href="/gs-cloud-license.pdf" className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded" download>
            📄 Download License PDF
          </a>
        </div>

        <div className="bg-white/10 backdrop-blur-lg border-white/10 p-6 rounded-xl space-y-4">
          <h2 className="text-3xl font-bold">💬 Contact Inofomoh</h2>
          <p>
            Interested in a license? Contact me directly on WhatsApp:<br/>
            <a href="https://wa.me/2347044618291" className="text-blue-400 underline" target="_blank">+234 704 461 8291</a>
          </p>
          <p>Or enter your email and I’ll reach out to you:</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} className="p-2 rounded bg-gray-800 text-white flex-grow"/>
            <button className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded">Notify Me</button>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg border-white/10 p-6 rounded-xl space-y-4">
          <h2 className="text-3xl font-bold">🧠 About the Founder</h2>
          <p>
            I’m <strong>Inofomoh Abdulshakur</strong>, a 20-year-old tech inventor from Nigeria. I built GS Cloud — a next-gen cloud system that powers Africa with offline + online access to file storage, AI, robotics, and national infrastructure.
          </p>
          <p>
            This platform can store large files like AWS, deliver offline sync, and empower nations with their own sovereign cloud tech. Join the movement and license it today.
          </p>
        </div>
      </div>
    </div>
  );
}
