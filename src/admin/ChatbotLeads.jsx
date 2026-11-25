
import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function ChatbotLeads() {
  const [leads, setLeads] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await api.get("/chatbot/leads");
        setLeads(res.data.leads);
      } catch (err) {
        console.error("Failed to fetch chatbot leads:", err);
        setError("Unable to load chatbot leads. Please try again.");
        setLeads([]);
      }
    };

    fetchLeads();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">
        Chatbot Leads
      </h1>

      <p className="mt-1 text-slate-400">
        Customer enquiries submitted through the website chatbot.
      </p>

      <div className="mt-8 space-y-4">
        {leads?.map((lead) => (
          <div
            key={lead._id}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-medium text-slate-100">
                  {lead.name}
                </span>

                <span className="mx-2 text-slate-500">·</span>

                <a
                  href={`mailto:${lead.email}`}
                  className="text-teal-400 hover:underline"
                >
                  {lead.email}
                </a>
              </div>

              <span className="text-xs text-slate-500">
                {new Date(lead.createdAt).toLocaleString()}
              </span>
            </div>

            <p className="mt-2 text-sm text-slate-400">
              Phone: {lead.phone}
            </p>

            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-300">
              {lead.message}
            </p>

            <p className="mt-3 text-sm text-teal-400">
              Status: {lead.status}
            </p>
          </div>
        ))}

        {leads === null && (
          <p className="py-10 text-center text-slate-500">
            Loading chatbot leads...
          </p>
        )}

        {leads?.length === 0 && !error && (
          <p className="py-10 text-center text-slate-500">
            No chatbot leads yet.
          </p>
        )}

        {error && (
          <p className="py-10 text-center text-red-400">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
