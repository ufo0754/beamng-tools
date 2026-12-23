"use client";

import { trackGoal } from "./AnalyticsEvents";

import { useEffect, useMemo, useState } from "react";
import { RotateCcw, Sliders } from "lucide-react";
import { GEAR_PRESETS } from "@/data/beamng-data";

const KMH_TO_MPH = 0.621371;
const INCH_TO_METERS = 0.0254;

export function GearRatioCalculator() {
  const [activePreset, setActivePreset] = useState<string>("drift");
  const [tireDiameterIn, setTireDiameterIn] = useState<number>(GEAR_PRESETS[0].tireDiameterIn);
  const [finalDrive, setFinalDrive] = useState<number>(GEAR_PRESETS[0].finalDrive);
  const [redlineRpm, setRedlineRpm] = useState<number>(GEAR_PRESETS[0].redlineRpm);
  const [gears, setGears] = useState<number[]>([...GEAR_PRESETS[0].gears]);

  const applyPreset = (presetId: string) => {
    const preset = GEAR_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setShift(0);
    setBand(3500);
    setActivePreset(preset.id);
    setTireDiameterIn(preset.tireDiameterIn);
    setFinalDrive(preset.finalDrive);
    setRedlineRpm(preset.redlineRpm);
    setGears([...preset.gears]);
  };

  const updateGear = (index: number, val: number) => {
    setActivePreset("custom");
    setGears((prev) => prev.map((g, i) => (i === index ? val : g)));
  };

  // Exact physics formula using unrounded raw floats; round ONLY when rendering display strings
  const rows = useMemo(() => {
    const safeDiameterIn = Math.max(10, Math.min(50, tireDiameterIn || 25));
    const safeFinalDrive = Math.max(1.5, Math.min(8.0, finalDrive || 3.5));
    const safeRpm = Math.max(2000, Math.min(14000, redlineRpm || 7000));
    const tireCircumferenceM = safeDiameterIn * INCH_TO_METERS * Math.PI;

    const computed = gears.map((rawRatio, idx) => {
      const ratio = Math.max(0.3, Math.min(8.0, rawRatio || 1));
      const speedKmh = (safeRpm * tireCircumferenceM * 60) / (ratio * safeFinalDrive * 1000);
      const speedMph = speedKmh * KMH_TO_MPH;
      const totalReduction = ratio * safeFinalDrive;
      return {
        gearNumber: idx + 1,
        ratio,
        totalReduction,
        speedKmh,
        speedMph,
      };
    });

    const maxKmh = Math.max(...computed.map((r) => r.speedKmh), 1);

    return computed.map((r, idx) => {
      const next = computed[idx + 1];
      const dropRpm = next ? safeRpm * (next.ratio / r.ratio) : null;
      return {
        ...r,
        barPct: Math.min(100, (r.speedKmh / maxKmh) * 100),
        dropRpm,
      };
    });
  }, [tireDiameterIn, finalDrive, redlineRpm, gears]);

  const topGear = rows[rows.length - 1];
  const tireCircumferenceM = Math.max(10, tireDiameterIn || 25) * INCH_TO_METERS * Math.PI;

  const [mph, setMph] = useState(false);
  const [shift, setShift] = useState(0);
  const [band, setBand] = useState(3500);
  const [share, setShare] = useState("");
  const limit = Math.max(2000, Math.min(14000, redlineRpm || 7000));
  const rpm = Math.min(shift || limit, limit);
  const setup = [
    Math.max(10, Math.min(50, tireDiameterIn || 25)),
    Math.max(1.5, Math.min(8, finalDrive || 3.5)),
    limit,
    ...rows.map((r) => r.ratio),
    rpm,
    band,
  ];
  const current = { setup, rows, rpm, limit };
  const [saved, setSaved] = useState<typeof current | null>(null);
  const [ready, setReady] = useState(false);
  function restore(v: number[]) {
    setTireDiameterIn(v[0]);
    setFinalDrive(v[1]);
    setRedlineRpm(v[2]);
    setGears(v.slice(3, 9));
    setShift(v[9] === v[2] ? 0 : v[9]);
    setBand(v[10]);
    setActivePreset("custom");
  }
  useEffect(() => {
    function parse(str: string | null) {
      const v = str?.split(",").map(Number);
      const ranges = [
        [10, 50],
        [1.5, 8],
        [2000, 14000],
        ...Array(6).fill([0.3, 8]),
        [1000, 14000],
        [0, 14000],
      ];
      return v?.length === 11 && v.every((x, i) => x >= ranges[i][0] && x <= ranges[i][1]) ? v : null;
    }
    const q = new URLSearchParams(location.search);
    try {
      const v = parse(q.get("setup")) || parse(localStorage.getItem("bng_gears_v1"));
      if (v) restore(v);
    } catch {
      /* Session only */
    }
    setMph(q.get("unit") === "mph");
    setReady(true);
  }, []);
  const data = setup.join(",");
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("bng_gears_v1", data);
      } catch {}
  }, [ready, data]);
  const url = "?setup=" + data + "&unit=" + (mph ? "mph" : "kmh") + "#shift";
  const unit = mph ? "mph" : "km/h";
  const speed = (r: typeof topGear) => (mph ? r.speedMph : r.speedKmh);
  const valid = (v: typeof current) => v.rows.every((r) => !r.dropRpm || r.dropRpm < v.limit);
  const maxSpeed =
    Math.ceil(Math.max(...[current, saved].flatMap((v) => (v ? v.rows.map(speed) : []))) / 10) * 10;
  const maxRpm = Math.max(limit, saved?.limit || 0);
  const X = (s: number) => 64 + (510 * s) / maxSpeed;
  const Y = (r: number) => 224 - (194 * r) / maxRpm;
  function path(v: typeof current) {
    return (
      "M64 224 " +
      v.rows
        .map((r, i) => {
          const last = i === v.rows.length - 1;
          const x = X(speed(r) * (last ? 1 : v.rpm / v.limit));
          return (
            "L" +
            x +
            " " +
            Y(last ? v.limit : v.rpm) +
            (r.dropRpm ? " V" + Y((r.dropRpm * v.rpm) / v.limit) : "")
          );
        })
        .join(" ")
    );
  }

  return (
    <section
      aria-label="BeamNG Gear Ratio Speed Calculator"
      className="rounded-2xl border p-4 sm:p-6"
      style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
    >
      <div id="shift" className="readout">
        <div>
          Top gear
          <b>
            {speed(topGear).toFixed(1)} {unit}
          </b>
        </div>
        <div>
          Shift RPM<b>{rpm}</b>
        </div>
        <div>
          Below band
          <b>
            {valid(current)
              ? rows.filter((r) => r.dropRpm && (r.dropRpm * rpm) / limit < band).length
              : "Check ratios"}
          </b>
        </div>
      </div>
      <div className="bench">
        <b>Shift trace · RPM vs {unit}</b>
        <button className="float-right" data-track="speed_unit" onClick={() => setMph(!mph)}>
          {mph ? "km/h" : "mph"}
        </button>
        {valid(current) ? (
          <svg
            viewBox="0 0 610 268"
            role="img"
            aria-label="RPM by speed through six gears"
            className="w-full clear-both"
            style={{ background: "#141a23", borderRadius: 10, color: "#d6e1ee" }}
          >
            <rect
              x="64"
              y={Y(limit)}
              width="510"
              height={Math.max(0, Y(band) - Y(limit))}
              fill="#24978c"
              opacity=".23"
            />
            {[0, 0.25, 0.5, 0.75, 1].map((f) => (
              <g key={f} fontSize="19" fill="currentColor">
                <path
                  d={"M64 " + Y(maxRpm * f) + "h510 M" + X(maxSpeed * f) + " 30v194"}
                  stroke="currentColor"
                  opacity=".15"
                />
                <text x="59" y={Y(maxRpm * f) + 6} textAnchor="end">
                  {Math.round(f * maxRpm)}
                </text>
                <text x={X(maxSpeed * f)} y="250" textAnchor="middle">
                  {Math.round(maxSpeed * f)}
                </text>
              </g>
            ))}
            {saved && (
              <path d={path(saved)} fill="none" stroke="#cceeff" strokeDasharray="6 4" strokeWidth="3" />
            )}
            <path d={path(current)} fill="none" stroke="#ff963d" strokeWidth="4" />
          </svg>
        ) : (
          <p>Use descending ratios for consecutive gears to draw the trace.</p>
        )}
        <div className="pairs">
          <label>
            Shift RPM · {rpm}
            <input
              type="range"
              min={1000}
              max={limit}
              step={50}
              value={rpm}
              data-track="shift_rpm" onChange={(e) => setShift(+e.target.value)}
            />
          </label>
          <label>
            Band floor · {band}
            <input
              type="range"
              min={0}
              max={Math.max(limit, band)}
              step={50}
              value={band}
              data-track="band_floor" onChange={(e) => setBand(+e.target.value)}
            />
          </label>
        </div>
        <p>
          Orange B · {saved ? "dashed A · " : ""}shaded power band to redline. Theoretical speeds, ignoring
          slip and drag. The table below always shifts at redline. The last setup is stored on this device
          when available.
        </p>
        {band > rpm && <p>Shift RPM is below the selected power band.</p>}
        {valid(current) && (
          <p>
            After shift ·{" "}
            {rows
              .slice(0, -1)
              .map((r) => "G" + (r.gearNumber + 1) + " " + Math.round(((r.dropRpm || 0) * rpm) / limit))
              .join(" / ")}{" "}
            RPM
          </p>
        )}
        <button disabled={!valid(current)} data-track="save_gears" onClick={() => { setSaved(current); trackGoal("gear_setup_saved"); }}>
          Save as A
        </button>
        {saved && <button data-track="restore_gears" onClick={() => restore(saved.setup)}>Restore A</button>}
        <button
          data-track="copy_gears" onClick={async () => {
            try {
              await navigator.clipboard.writeText(location.origin + location.pathname + url);
              setShare(url);
            } catch {
              setShare("manual");
            }
          }}
        >
          {share === url ? "Link copied" : "Copy setup link"}
        </button>
        {share === "manual" && (
          <input
            aria-label="Setup link"
            readOnly
            value={location.origin + location.pathname + url}
            onFocus={(e) => e.target.select()}
          />
        )}
      </div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold sm:text-xl" style={{ color: "var(--ap-text)" }}>
            Transmission &amp; Gear Ratio Calculator
          </h2>
          <p className="text-xs sm:text-sm" style={{ color: "var(--ap-muted)" }}>
            Pick a BeamNG tuning preset or dial in your exact Tuning menu ratios to preview redline speed per
            gear.
          </p>
        </div>
        <button
          type="button"
          data-skip-track onClick={() => applyPreset("drift")}
          className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition hover:opacity-80"
          style={{
            backgroundColor: "var(--ap-recessed)",
            borderColor: "var(--ap-border)",
            color: "var(--ap-text)",
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Presets */}
      <div className="mb-5 flex flex-wrap gap-2">
        {GEAR_PRESETS.map((p) => {
          const active = activePreset === p.id;
          return (
            <button
              key={p.id}
              type="button"
              data-track="gear_preset" onClick={() => applyPreset(p.id)}
              className="rounded-xl border px-3 py-2 text-xs font-semibold transition"
              style={{
                backgroundColor: active ? "var(--ap-accent)" : "var(--ap-recessed)",
                borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                color: active ? "#ffffff" : "var(--ap-text)",
              }}
            >
              {p.name}
            </button>
          );
        })}
      </div>

      {/* Primary Vehicle Inputs */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div
          className="rounded-xl border p-3.5"
          style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
        >
          <div className="flex items-center justify-between text-xs font-semibold">
            <label htmlFor="tire-dia" style={{ color: "var(--ap-muted)" }}>
              Tire Diameter (in)
            </label>
            <span className="font-mono" style={{ color: "var(--ap-accent)" }}>
              {tireDiameterIn.toFixed(1)}&quot; ({(tireDiameterIn * 25.4).toFixed(0)} mm)
            </span>
          </div>
          <input
            id="tire-dia"
            type="number"
            step="0.1"
            min="15"
            max="44"
            value={tireDiameterIn}
            data-track="tire_diameter" onChange={(e) => {
              setActivePreset("custom");
              setTireDiameterIn(parseFloat(e.target.value) || 25);
            }}
            className="mt-2 w-full rounded-lg border px-2.5 py-1.5 font-mono text-sm"
            style={{
              backgroundColor: "var(--ap-surface)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          />
          <p className="mt-1.5 text-[11px]" style={{ color: "var(--ap-muted)" }}>
            Circumference: {tireCircumferenceM.toFixed(3)} m
          </p>
        </div>

        <div
          className="rounded-xl border p-3.5"
          style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
        >
          <div className="flex items-center justify-between text-xs font-semibold">
            <label htmlFor="final-drive" style={{ color: "var(--ap-muted)" }}>
              Final Drive Ratio
            </label>
            <span className="font-mono" style={{ color: "var(--ap-cyan)" }}>
              {finalDrive.toFixed(2)}:1
            </span>
          </div>
          <input
            id="final-drive"
            type="number"
            step="0.05"
            min="2.0"
            max="6.5"
            value={finalDrive}
            data-track="final_drive" onChange={(e) => {
              setActivePreset("custom");
              setFinalDrive(parseFloat(e.target.value) || 3.5);
            }}
            className="mt-2 w-full rounded-lg border px-2.5 py-1.5 font-mono text-sm"
            style={{
              backgroundColor: "var(--ap-surface)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          />
          <p className="mt-1.5 text-[11px]" style={{ color: "var(--ap-muted)" }}>
            Higher = quicker acceleration, lower top speed
          </p>
        </div>

        <div
          className="rounded-xl border p-3.5"
          style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
        >
          <div className="flex items-center justify-between text-xs font-semibold">
            <label htmlFor="redline-rpm" style={{ color: "var(--ap-muted)" }}>
              Redline RPM
            </label>
            <span className="font-mono" style={{ color: "var(--ap-accent)" }}>
              {redlineRpm.toLocaleString()} RPM
            </span>
          </div>
          <input
            id="redline-rpm"
            type="number"
            step="100"
            min="3000"
            max="12000"
            value={redlineRpm}
            data-track="redline" onChange={(e) => {
              setActivePreset("custom");
              setRedlineRpm(parseInt(e.target.value, 10) || 7000);
            }}
            className="mt-2 w-full rounded-lg border px-2.5 py-1.5 font-mono text-sm"
            style={{
              backgroundColor: "var(--ap-surface)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          />
          <p className="mt-1.5 text-[11px]" style={{ color: "var(--ap-muted)" }}>
            Theoretical 6th top speed: {topGear.speedMph.toFixed(1)} mph
          </p>
        </div>
      </div>

      {/* 1st - 6th Gear Ratio Inputs */}
      <div className="mt-4">
        <div
          className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide"
          style={{ color: "var(--ap-muted)" }}
        >
          <Sliders className="h-3.5 w-3.5" style={{ color: "var(--ap-accent)" }} />
          Individual Gear Ratios (1st – 6th)
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {gears.map((g, i) => (
            <div
              key={i}
              className="rounded-xl border p-2.5"
              style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
            >
              <label
                htmlFor={`gear-${i + 1}`}
                className="block text-[11px] font-semibold"
                style={{ color: "var(--ap-muted)" }}
              >
                Gear {i + 1}
              </label>
              <input
                id={`gear-${i + 1}`}
                type="number"
                step="0.01"
                min="0.4"
                max="6.0"
                value={g}
                data-track="ratio" onChange={(e) => updateGear(i, parseFloat(e.target.value) || 1)}
                className="mt-1 w-full rounded-lg border px-2 py-1 font-mono text-sm"
                style={{
                  backgroundColor: "var(--ap-surface)",
                  borderColor: "var(--ap-border)",
                  color: "var(--ap-text)",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Visual Bar Chart + Live Results Table */}
      <div className="mt-6 space-y-3">
        <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
          Theoretical Max Speed per Gear (at {redlineRpm.toLocaleString()} RPM)
        </h3>
        <div className="space-y-2.5">
          {rows.map((r) => (
            <div key={r.gearNumber} className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold" style={{ color: "var(--ap-text)" }}>
                  Gear {r.gearNumber}{" "}
                  <span className="font-mono font-normal" style={{ color: "var(--ap-muted)" }}>
                    ({r.ratio.toFixed(2)}:1 · Eff. {r.totalReduction.toFixed(2)}:1)
                  </span>
                </span>
                <span className="font-mono font-semibold" style={{ color: "var(--ap-accent)" }}>
                  {r.speedMph.toFixed(1)} mph / {r.speedKmh.toFixed(1)} km/h
                </span>
              </div>
              <div
                className="h-3 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: "var(--ap-recessed)" }}
              >
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{
                    width: `${r.barPct.toFixed(1)}%`,
                    background: "linear-gradient(90deg, var(--ap-accent-strong), var(--ap-cyan))",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto pt-2">
          <table className="w-full min-w-[480px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                <th className="py-2 pr-3 font-semibold">Gear</th>
                <th className="py-2 pr-3 font-semibold">Ratio</th>
                <th className="py-2 pr-3 font-semibold">Total Reduction</th>
                <th className="py-2 pr-3 font-semibold">Max Speed (mph)</th>
                <th className="py-2 pr-3 font-semibold">Max Speed (km/h)</th>
                <th className="py-2 font-semibold">Upshift RPM Drop</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.gearNumber} className="border-b" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="py-2 pr-3 font-semibold">Gear {r.gearNumber}</td>
                  <td className="py-2 pr-3 font-mono">{r.ratio.toFixed(2)}</td>
                  <td className="py-2 pr-3 font-mono">{r.totalReduction.toFixed(2)}:1</td>
                  <td className="py-2 pr-3 font-mono font-semibold" style={{ color: "var(--ap-accent)" }}>
                    {r.speedMph.toFixed(1)} mph
                  </td>
                  <td className="py-2 pr-3 font-mono" style={{ color: "var(--ap-cyan)" }}>
                    {r.speedKmh.toFixed(1)} km/h
                  </td>
                  <td className="py-2 font-mono" style={{ color: "var(--ap-muted)" }}>
                    {r.dropRpm ? `→ ${Math.round(r.dropRpm).toLocaleString()} RPM` : "Top Gear"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
