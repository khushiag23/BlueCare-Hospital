"use client";

import type { ReactNode } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/Card";
import { Badge } from "@/app/components/ui/Badge";
import { Progress } from "@/app/components/ui/Progress";
import { Table, TableContainer } from "@/app/components/ui/Table";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  IconArrowDownRight,
  IconArrowUpRight,
  IconBed,
  IconCalendar,
  IconPatients,
  IconStethoscope,
} from "@/app/components/icons";

type StatCard = {
  title: string;
  value: string;
  trend: { direction: "up" | "down"; text: string };
  icon: ReactNode;
};

const stats: StatCard[] = [
  {
    title: "Total Patients Today",
    value: "186",
    trend: { direction: "up", text: "+8.2% vs yesterday" },
    icon: <IconPatients />,
  },
  {
    title: "Available Beds",
    value: "42",
    trend: { direction: "up", text: "+3 beds freed" },
    icon: <IconBed />,
  },
  {
    title: "Doctors On Duty",
    value: "28",
    trend: { direction: "down", text: "-2 from last shift" },
    icon: <IconStethoscope />,
  },
  {
    title: "Emergency Queue",
    value: "11",
    trend: { direction: "up", text: "+4 in last hour" },
    icon: <IconCalendar />,
  },
];

const hourlyInflow = [12, 10, 18, 24, 26, 22, 30, 38, 34, 28, 20, 16];

const patientFlowData = hourlyInflow.map((patients, idx) => {
  const hour = 6 + idx * 1.5;
  const labelHour = Math.floor(hour);
  const labelMinutes = hour % 1 === 0 ? "00" : "30";
  const label = `${String(labelHour).padStart(2, "0")}:${labelMinutes}`;

  return { time: label, patients };
});

const opdIpd = [
  { label: "Mon", opd: 52, ipd: 22 },
  { label: "Tue", opd: 62, ipd: 28 },
  { label: "Wed", opd: 58, ipd: 26 },
  { label: "Thu", opd: 70, ipd: 34 },
  { label: "Fri", opd: 66, ipd: 30 },
];

type TooltipPayload = {
  value?: number;
  name?: string;
};

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-card">
      <div className="text-xs font-semibold text-slate-900">{label}</div>
      <div className="mt-1 space-y-0.5 text-xs text-slate-600">
        {payload.map((p, idx) => (
          <div
            key={`${p.name ?? "v"}-${idx}`}
            className="flex items-center justify-between gap-6"
          >
            <span className="truncate">{p.name}</span>
            <span className="font-medium text-slate-900">{p.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const departments = [
  { name: "Cardiology", load: 76 },
  { name: "Orthopedics", load: 58 },
  { name: "General", load: 64 },
  { name: "Pediatrics", load: 49 },
];

const appointments = [
  {
    patient: "Aisha Khan",
    doctor: "Dr. Mehta",
    department: "Cardiology",
    time: "10:30 AM",
    status: "confirmed" as const,
  },
  {
    patient: "Rohan Singh",
    doctor: "Dr. Iyer",
    department: "General",
    time: "11:15 AM",
    status: "pending" as const,
  },
  {
    patient: "Meera Patel",
    doctor: "Dr. Sharma",
    department: "Orthopedics",
    time: "12:00 PM",
    status: "confirmed" as const,
  },
  {
    patient: "Arjun Verma",
    doctor: "Dr. Nair",
    department: "Pediatrics",
    time: "01:10 PM",
    status: "cancelled" as const,
  },
  {
    patient: "Neha Gupta",
    doctor: "Dr. Joshi",
    department: "Cardiology",
    time: "02:45 PM",
    status: "pending" as const,
  },
  {
    patient: "Vikram Rao",
    doctor: "Dr. Desai",
    department: "General",
    time: "03:20 PM",
    status: "confirmed" as const,
  },
];

function PatientFlowChart() {
  return (
    <div className="mt-4 rounded-2xl bg-slate-50 p-3 ring-1 ring-inset ring-slate-200">
      <div className="h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={patientFlowData}
            margin={{ left: 8, right: 12, top: 8, bottom: 0 }}
          >
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              interval={1}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              width={32}
            />
            <Tooltip content={<ChartTooltip />} />
            <Line
              type="monotone"
              dataKey="patients"
              name="Patients"
              stroke="#3b97f6"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function OpdIpdChart() {
  return (
    <div className="mt-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-inset ring-slate-200">
      <div className="h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={opdIpd}
            margin={{ left: 8, right: 12, top: 8, bottom: 0 }}
          >
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
              width={32}
            />
            <Tooltip content={<ChartTooltip />} />
            <Bar
              dataKey="opd"
              name="OPD"
              fill="#3b97f6"
              radius={[10, 10, 0, 0]}
            />
            <Bar
              dataKey="ipd"
              name="IPD"
              fill="#bfe0fe"
              radius={[10, 10, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex items-center gap-4 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <span className="inline-flex size-2 rounded-full bg-brand-500" />
          <span>OPD</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex size-2 rounded-full bg-brand-200" />
          <span>IPD</span>
        </div>
      </div>
    </div>
  );
}

export function DashboardContent() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 md:text-2xl">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Live operational snapshot for today.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="overflow-hidden">
            <CardBody className="pt-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm font-medium text-slate-600">
                    {stat.title}
                  </div>
                  <div className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
                    {stat.value}
                  </div>
                </div>
                <div className="flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100">
                  {stat.icon}
                </div>
              </div>

              <div className="mt-4 inline-flex items-center gap-2 text-xs">
                <span
                  className={
                    stat.trend.direction === "up"
                      ? "text-emerald-700"
                      : "text-rose-700"
                  }
                >
                  {stat.trend.direction === "up" ? (
                    <IconArrowUpRight width={16} height={16} />
                  ) : (
                    <IconArrowDownRight width={16} height={16} />
                  )}
                </span>
                <span className="text-slate-600">{stat.trend.text}</span>
              </div>
            </CardBody>
          </Card>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Patient Flow (Hourly)</CardTitle>
            <p className="mt-1 text-sm text-slate-600">
              Patient inflow trend across the day.
            </p>
          </CardHeader>
          <CardBody>
            <PatientFlowChart />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>OPD vs IPD (Week)</CardTitle>
            <p className="mt-1 text-sm text-slate-600">
              Comparison of outpatient vs inpatient volume.
            </p>
          </CardHeader>
          <CardBody>
            <OpdIpdChart />
          </CardBody>
        </Card>
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Department Load
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Capacity utilization by department.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {departments.map((d) => (
            <Card key={d.name}>
              <CardBody className="pt-5">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-slate-900">
                    {d.name}
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    {d.load}%
                  </div>
                </div>
                <div className="mt-3">
                  <Progress value={d.load} />
                </div>
                <div className="mt-3 text-xs text-slate-600">
                  {d.load >= 70
                    ? "High load — monitor staffing"
                    : d.load >= 50
                    ? "Normal load"
                    : "Low load"}
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <div className="mb-3">
            <h2 className="text-base font-semibold text-slate-900">
              Appointments
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Upcoming appointments overview.
            </p>
          </div>

          <TableContainer>
            <div className="max-h-[360px] overflow-auto">
              <Table>
                <thead className="sticky top-0 bg-white">
                  <tr className="border-b border-slate-200 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-5 py-3">Patient Name</th>
                    <th className="px-5 py-3">Doctor</th>
                    <th className="px-5 py-3">Department</th>
                    <th className="px-5 py-3">Time</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((a) => (
                    <tr
                      key={`${a.patient}-${a.time}`}
                      className="border-b border-slate-100 last:border-b-0"
                    >
                      <td className="px-5 py-3 font-medium text-slate-900">
                        {a.patient}
                      </td>
                      <td className="px-5 py-3 text-slate-600">{a.doctor}</td>
                      <td className="px-5 py-3 text-slate-600">
                        {a.department}
                      </td>
                      <td className="px-5 py-3 text-slate-600">{a.time}</td>
                      <td className="px-5 py-3">
                        <Badge variant={a.status}>
                          {a.status === "confirmed"
                            ? "Confirmed"
                            : a.status === "pending"
                            ? "Pending"
                            : "Cancelled"}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </TableContainer>
        </div>

        <div>
          <div className="mb-3">
            <h2 className="text-base font-semibold text-slate-900">Alerts</h2>
            <p className="mt-1 text-sm text-slate-600">
              Operational warnings requiring attention.
            </p>
          </div>

          <div className="space-y-4">
            <Card className="border-rose-200 bg-rose-50/40">
              <CardBody className="pt-5">
                <div className="text-sm font-semibold text-rose-800">
                  ICU Capacity Alert
                </div>
                <div className="mt-1 text-sm text-rose-700">
                  ICU occupancy is at 92%. Consider escalating discharge
                  planning.
                </div>
                <div className="mt-3 text-xs font-medium text-rose-800">
                  Priority: High
                </div>
              </CardBody>
            </Card>

            <Card className="border-amber-200 bg-amber-50/50">
              <CardBody className="pt-5">
                <div className="text-sm font-semibold text-amber-900">
                  Doctor Unavailability
                </div>
                <div className="mt-1 text-sm text-amber-800">
                  Orthopedics: Dr. Sharma unavailable 2:00–4:00 PM.
                </div>
                <div className="mt-3 text-xs font-medium text-amber-900">
                  Priority: Medium
                </div>
              </CardBody>
            </Card>

            <Card className="border-brand-200 bg-brand-50/60">
              <CardBody className="pt-5">
                <div className="text-sm font-semibold text-brand-900">
                  Emergency Overload
                </div>
                <div className="mt-1 text-sm text-brand-800">
                  Triage wait time increased. Route non-critical cases to OPD.
                </div>
                <div className="mt-3 text-xs font-medium text-brand-900">
                  Priority: Medium
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
