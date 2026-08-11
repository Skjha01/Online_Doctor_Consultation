export default function DoctorProfileCard({ doctor }) {
  
  return (
    <div className="relative max-w-5xl mx-auto">

      {/* Ambient Background Glow */}
      <div className="absolute -inset-10 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/20 blur-3xl rounded-full" />

      <div className="
        relative rounded-[32px] overflow-hidden
        border border-white/10
        bg-gradient-to-br from-[#0b0f1a] via-[#0b0f1a] to-[#11182a]
        shadow-[0_40px_120px_rgba(99,102,241,0.25)]
        backdrop-blur-2xl
        transition-all duration-500
        hover:shadow-indigo-500/40
      ">
        <div className="grid md:grid-cols-3 gap-4 p-4">

          {/* Image Section */}
          <div className="relative group">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-indigo-500/30 to-cyan-500/30 blur-2xl opacity-70 group-hover:opacity-100 transition" />

            <img
              src={doctor.image || "/doctor.png"}
              alt="Doctor"
              className="
                relative w-full h-full object-cover
                rounded-3xl
                border border-white/10
                shadow-xl
                transition-transform duration-500
                group-hover:scale-[1.03]
              "
            />

            {/* Status Dot */}
            <span className="absolute top-4 right-4 w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_12px_#34d399]" />
          </div>

          {/* Content */}
          <div className="md:col-span-2 flex flex-col justify-between">

            {/* Header */}
            <div>
              <span className="
                inline-flex items-center gap-2
                mb-4 px-4 py-1.5
                text-xs tracking-widest uppercase
                text-indigo-300
                bg-indigo-500/10
                border border-indigo-400/20
                rounded-full
              ">
                ✔ Verified Specialist
              </span>

              <h2 className="
                text-3xl font-bold text-white
                tracking-tight
              ">
                Dr. {doctor.name}
              </h2>

              <p className="mt-1 text-lg text-indigo-300">
                {doctor.doctor?.specialist}
              </p>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-5">
              {[
                { label: "Experience", value: `${doctor.doctor?.experienceYears || 0}+ yrs` },
                { label: "Patients Treated", value: `${doctor.doctor?.patientTreated || 0}+` },
                { label: "Rating", value: "4.8 ★" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="
                    group rounded-2xl p-5
                    bg-white/5 border border-white/10
                    backdrop-blur-xl
                    transition-all duration-300
                    hover:bg-white/10
                    hover:-translate-y-1
                  "
                >
                  <p className="text-xs text-slate-400 uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* About */}
            <div className="mt-8">
              <h3 className="text-sm uppercase tracking-widest text-slate-400 mb-2">
                About Doctor
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm">
                {doctor.doctor?.about || "No description available."}
              </p>
            </div>
          </div>

        </div>
        {/* Education */}
        <div className="mt-0 p-8">
          <h3 className="text-sm uppercase tracking-widest text-slate-400 mb-3">
            Education & Training
          </h3>

          <ul className="space-y-3">
            {(doctor.doctor?.education || []).map((item, index) => (
              <li
                key={index}
                className="
                      flex items-center gap-3
                      text-sm text-slate-300
                      bg-white/5
                      border border-white/10
                      rounded-xl px-4 py-2
                      backdrop-blur-md
                    "
              >
                <span className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#6366f1]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
