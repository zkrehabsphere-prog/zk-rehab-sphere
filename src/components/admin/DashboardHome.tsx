import React from 'react';
import { motion } from 'framer-motion';
import {
  UserCheck, FileText, Calendar, Database, AlertTriangle,
  Star
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';

export const DashboardHome: React.FC = () => {
  const {
    experts, blogs, appointments, reviews,
    updateAppointmentStatus, updateReviewStatus
  } = useSiteData();

  const pendingReviews = reviews.filter((r) => r.status === 'pending');
  const pendingAppointments = appointments.filter((a) => a.status === 'pending');
  const totalUrgentCount = pendingReviews.length + pendingAppointments.length;

  return (
    <div className="space-y-8 text-text-primary">

      {/* Dynamic Urgency / Alerts Section */}
      {totalUrgentCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-3xl bg-bg-surface border border-amber-400/50 space-y-4 shadow-sm"
        >
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
            <AlertTriangle size={20} className="animate-pulse" />
            <h3 className="text-sm font-black uppercase tracking-wider">
              Urgent Operations Center ({totalUrgentCount} Tasks Pending)
            </h3>
          </div>
          <p className="text-xs text-text-secondary">
            Please resolve the pending items below to publish reviews or confirm home therapist assignments.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pendingReviews.length > 0 && (
              <div className="space-y-3">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400 block">
                  Pending Patient Reviews ({pendingReviews.length})
                </span>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {pendingReviews.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-2xl bg-bg-secondary border border-border-subtle space-y-2 text-xs">
                      <div className="flex justify-between items-start">
                        <div>
                          <strong className="text-text-primary">{rev.patientName}</strong>
                          <p className="text-[10px] text-text-secondary">{rev.city} • {rev.treatment}</p>
                        </div>
                        <div className="flex text-[#F59E0B] gap-0.5">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} size={10} className="fill-[#F59E0B]" />
                          ))}
                        </div>
                      </div>
                      <p className="text-text-secondary italic font-medium leading-relaxed">
                        "{rev.message}"
                      </p>
                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-border-subtle">
                        <button
                          onClick={() => updateReviewStatus(rev.id, 'approved')}
                          className="px-2.5 py-1.5 rounded-lg bg-brand-soft text-brand-primary border border-brand-primary/30 hover:bg-brand-primary hover:text-text-inverse transition-colors font-bold text-[10px] uppercase cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => updateReviewStatus(rev.id, 'rejected')}
                          className="px-2.5 py-1.5 rounded-lg bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-500/30 hover:bg-red-600 hover:text-white transition-colors font-bold text-[10px] uppercase cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pendingAppointments.length > 0 && (
              <div className="space-y-3">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-primary block">
                  Pending Appointment Calls ({pendingAppointments.length})
                </span>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {pendingAppointments.map((appt) => (
                    <div key={appt.id} className="p-4 rounded-2xl bg-bg-secondary border border-border-subtle space-y-2 text-xs">
                      <div className="flex justify-between items-start">
                        <div>
                          <strong className="text-text-primary">{appt.patientName}</strong>
                          <p className="text-[10px] text-text-secondary">{appt.locationArea} Tricity</p>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-400/30 text-[9px] font-black uppercase">
                          Call Patient
                        </span>
                      </div>
                      <div className="text-[10px] text-text-secondary space-y-0.5">
                        <p>📞 Phone: {appt.patientPhone}</p>
                        <p>📅 Date: {appt.preferredDate}</p>
                        <p>💆 Service: {appt.selectedService}</p>
                      </div>
                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-border-subtle">
                        <button
                          onClick={() => updateAppointmentStatus(appt.id, 'confirmed')}
                          className="px-2.5 py-1.5 rounded-lg bg-brand-soft text-brand-primary border border-brand-primary/30 hover:bg-brand-primary hover:text-text-inverse transition-colors font-bold text-[10px] uppercase cursor-pointer"
                        >
                          Confirm Visit
                        </button>
                        <button
                          onClick={() => updateAppointmentStatus(appt.id, 'cancelled')}
                          className="px-2.5 py-1.5 rounded-lg bg-bg-surface text-text-secondary border border-border-subtle hover:bg-red-50 hover:text-red-600 transition-colors font-bold text-[10px] uppercase cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-3xl bg-bg-surface border border-border-subtle shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-extrabold uppercase text-text-secondary">Total Doctors</span>
            <UserCheck size={18} className="text-brand-primary" />
          </div>
          <p className="text-3xl font-black text-text-primary font-mono">{experts.length}</p>
        </div>

        <div className="p-6 rounded-3xl bg-bg-surface border border-border-subtle shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-extrabold uppercase text-text-secondary">Published Articles</span>
            <FileText size={18} className="text-brand-primary" />
          </div>
          <p className="text-3xl font-black text-text-primary font-mono">{blogs.length}</p>
        </div>

        <div className="p-6 rounded-3xl bg-bg-surface border border-border-subtle shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-extrabold uppercase text-text-secondary">Patient Bookings</span>
            <Calendar size={18} className="text-brand-primary" />
          </div>
          <p className="text-3xl font-black text-text-primary font-mono">{appointments.length}</p>
        </div>

        <div className="p-6 rounded-3xl bg-bg-surface border border-border-subtle shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-extrabold uppercase text-text-secondary">Storage Engine</span>
            <Database size={18} className="text-brand-primary" />
          </div>
          <p className="text-sm font-bold text-brand-primary">IndexedDB Active</p>
        </div>
      </div>

      {/* Appointments List */}
      <div className="p-8 rounded-3xl bg-bg-surface border border-border-subtle space-y-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-text-primary">Recent Patient Home Appointments</h3>
          <span className="text-xs text-text-secondary font-mono">{appointments.length} Total Requests</span>
        </div>

        {appointments.length === 0 ? (
          <div className="p-8 text-center bg-bg-secondary rounded-2xl border border-border-subtle text-xs text-text-secondary">
            No patient appointment bookings recorded yet. Use "Book Home Visit" on the public website to test!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border-subtle text-text-secondary font-bold uppercase">
                <tr>
                  <th className="py-3 px-4">Patient Name</th>
                  <th className="py-3 px-4">Phone / Email</th>
                  <th className="py-3 px-4">Area / Location</th>
                  <th className="py-3 px-4">Preferred Date</th>
                  <th className="py-3 px-4">Service</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle text-text-primary">
                {appointments.map((appt) => (
                  <tr key={appt.id} className="hover:bg-bg-secondary">
                    <td className="py-3 px-4 font-bold text-text-primary">{appt.patientName}</td>
                    <td className="py-3 px-4">
                      <p>{appt.patientPhone}</p>
                      <p className="text-[10px] text-text-secondary">{appt.patientEmail}</p>
                    </td>
                    <td className="py-3 px-4 font-semibold text-brand-primary">{appt.locationArea}</td>
                    <td className="py-3 px-4">{appt.preferredDate}</td>
                    <td className="py-3 px-4">{appt.selectedService}</td>
                    <td className="py-3 px-4">
                      <select
                        value={appt.status}
                        onChange={(e) => updateAppointmentStatus(appt.id, e.target.value as any)}
                        className="bg-bg-primary border border-border-subtle rounded-lg px-2 py-1 text-[11px] text-brand-primary font-bold focus:outline-none focus:border-brand-primary"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
