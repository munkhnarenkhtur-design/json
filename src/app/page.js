"use client";

import { useState } from "react";
import Image from "next/image";
import DataJson from "../utils/data.json";

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredData = DataJson.filter((person) =>
    person.firstname.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen p-6 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">User Directory</h1>
        <p className="text-slate-500 mb-6">Manage and view your team members and their assigned items.</p>
        
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="block placeholder:text-gray-500 text-gray-500 w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredData.length > 0 ? (
          filteredData.map((person, index) => (
            <div key={index} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 ">
              <div className="relative h-48 w-full bg-slate-200 overflow-hidden">
                <img 
                  src={person.image} 
                  alt={person.firstname}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-semibold text-slate-700 shadow-sm">
                  Age: {person.age}
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-slate-800 tracking-tight">
                    {person.firstname}
                  </h3>
                  <p className="text-sm text-slate-500 truncate">{person.email}</p>
                </div>

                <div className="bg-slate-50 rounded-lg p-2 mb-6 flex items-center justify-between border border-slate-100">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Password</span>
                  <span className="text-xs font-mono text-slate-600">{person.password}</span>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-3">
                    Assigned Items
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {person.items?.length > 0 ? (
                      person.items.map((item, idx) => (
                        <span key={idx} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                          {item.name}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400 italic">No items listed</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-slate-400 text-lg">Ийм нэртэй хүн байхгүй байна.</p>
          </div>
        )}
      </div>
    </div>
  );
}