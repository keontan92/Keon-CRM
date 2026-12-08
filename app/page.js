
"use client";

import { useEffect, useState } from "react";

const stages = [
  "New lead",
  "Follow Up",
  "Appointment",
  "Booked",
  "Long time no talk",
];

const initialClients = [
  { id: 1, name: "Alex Tan", interest: "🏠", stage: "New lead", phone: "", lastContact: new Date().toISOString(), nextStep: "First contact", remarks: [] },
  { id: 2, name: "Sarah Lim", interest: "🏢", stage: "Follow Up", phone: "", lastContact: new Date(Date.now() - 2 * 86400000).toISOString(), nextStep: "Check requirements", remarks: [] },
  { id: 3, name: "Daniel Lee", interest: "🏡", stage: "Appointment", phone: "", lastContact: new Date(Date.now() - 86400000).toISOString(), nextStep: "Arrange viewing", remarks: [] },
  { id: 4, name: "Michelle Wong", interest: "🏠", stage: "Booked", phone: "", lastContact: new Date().toISOString(), nextStep: "Prepare documents", remarks: [] },
  { id: 5, name: "Jason Ng", interest: "🏘️", stage: "Follow Up", phone: "", lastContact: new Date(Date.now() - 15 * 86400000).toISOString(), nextStep: "Reconnect", remarks: [] },
  { id: 6, name: "Emily Goh", interest: "🏡", stage: "New lead", phone: "", lastContact: new Date().toISOString(), nextStep: "Call client", remarks: [] },
  { id: 7, name: "Ryan Chua", interest: "🏢", stage: "Appointment", phone: "", lastContact: new Date(Date.now() - 4 * 86400000).toISOString(), nextStep: "Confirm appointment", remarks: [] },
  { id: 8, name: "Olivia Tan", interest: "🏠", stage: "Booked", phone: "", lastContact: new Date(Date.now() - 3 * 86400000).toISOString(), nextStep: "Follow up", remarks: [] },
];

export default function Home() {
  const [clients, setClients] = useState(initialClients);
  const [activeStage, setActiveStage] = useState("New lead");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("keon-crm-clients");
    if (saved) {
      try {
        setClients(JSON.parse(saved));
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("keon-crm-clients", JSON.stringify(clients));
  }, [clients]);

  const today = new Date().toDateString();

  const getDays = (date) =>
    Math.floor((Date.now() - new Date(date).getTime()) / 86400000);

  const updatedClients = clients.map((client) => ({
    ...client,
    stage:
      getDays(client.lastContact) >= 14 &&
      client.stage !== "Booked"
        ? "Long time no talk"
        : client.stage,
  }));

  const visibleClients = updatedClients.filter(
    (client) =>
      client.stage === activeStage &&
      client.name.toLowerCase().includes(search.toLowerCase())
  );

  function addClient(e) {
    e.preventDefault();
    if (!newName.trim()) return;

    const client = {
      id: Date.now(),
      name: newName.trim(),
      phone: newPhone.trim(),
      interest: "🏠",
      stage: "New lead",
      lastContact: new Date().toISOString(),
      nextStep: "First contact",
      remarks: [],
    };

    setClients([...clients, client]);
    setNewName("");
    setNewPhone("");
    setShowForm(false);
    setActiveStage("New lead");
  }

  function moveClient(id, stage) {
    setClients((current) =>
      current.map((client) =>
        client.id === id ? { ...client, stage } : client
      )
    );
  }

  function contactToday(id) {
    setClients((current) =>
      current.map((client) =>
        client.id === id
          ? { ...client, lastContact: new Date().toISOString() }
          : client
      )
    );
  }

  const todayList = updatedClients.filter(
    (client) =>
      getDays(client.lastContact) >= 14 ||
      new Date(client.lastContact).toDateString() === today
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-slate-900 px-5 py-5 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Keon CRM</h1>
            <p className="mt-1 text-sm text-slate-300">
              Property Client Follow-up
            </p>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-2 text-xs">
            Keon Property
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold">Today</h2>
          <p className="mt-1 text-sm text-slate-500">
            Clients who need your attention
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[30, 60, 90].map((days) => (
              <div key={days} className="rounded-xl bg-slate-50 p-3">
                <p className="text-2xl font-bold">
                  {updatedClients.filter(
                    (c) => getDays(c.lastContact) >= days
                  ).length}
                </p>
                <p className="text-xs text-slate-500">{days}+ days</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm font-medium">
            {todayList.length} clients to check
          </p>
        </section>

        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">My Clients</h2>
              <p className="text-sm text-slate-500">
                Manage your property leads
              </p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white"
            >
              + Add Client
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={addClient}
              className="mb-5 space-y-3 rounded-2xl bg-white p-4 shadow-sm"
            >
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Client name"
                className="w-full rounded-xl border p-3"
                required
              />
              <input
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="Phone / WhatsApp number"
                className="w-full rounded-xl border p-3"
              />
              <button className="rounded-xl bg-blue-600 px-5 py-3 text-white">
                Save Client
              </button>
            </form>
          )}

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search client name..."
            className="mb-4 w-full rounded-xl border border-slate-200 bg-white p-3"
          />

          <div className="mb-4 flex gap-2 overflow-x-auto pb-2">
            {stages.map((stage) => (
              <button
                key={stage}
                onClick={() => setActiveStage(stage)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm ${
                  activeStage === stage
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-600"
                }`}
              >
                {stage} ({updatedClients.filter((c) => c.stage === stage).length})
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {visibleClients.map((client) => (
              <article
                key={client.id}
                className="rounded-2xl bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold">
                      {client.interest} {client.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Last contact: {getDays(client.lastContact)} days ago
                    </p>
                    <p className="mt-2 text-sm">
                      Next step: {client.nextStep}
                    </p>
                  </div>
                  {getDays(client.lastContact) >= 14 && (
                    <span className="rounded-full bg-red-100 px-2 py-1 text-xs text-red-700">
                      14+ days
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => contactToday(client.id)}
                    className="rounded-lg bg-green-100 px-3 py-2 text-xs font-medium text-green-800"
                  >
                    I contacted them today
                  </button>
                  <select
                    value={client.stage}
                    onChange={(e) => moveClient(client.id, e.target.value)}
                    className="rounded-lg border px-3 py-2 text-xs"
                  >
                    {stages.map((stage) => (
                      <option key={stage}>{stage}</option>
                    ))}
                  </select>
                  {client.phone && (
                    <a
                      href={`https://wa.me/${client.phone.replace(/\D/g, "").replace(/^0/, "60")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg bg-green-600 px-3 py-2 text-xs text-white"
                    >
                      WhatsApp
                    </a>
                  )}
                </div>
              </article>
            ))}

            {visibleClients.length === 0 && (
              <div className="rounded-2xl bg-white p-8 text-center text-sm text-slate-500">
                No clients in this stage yet.
              </div>
            )}
          </div>
        </section>

        <p className="pb-6 text-center text-xs text-slate-400">
          Keon CRM · Your client relationships, organised.
        </p>
      </div>
    </main>
  );
}
