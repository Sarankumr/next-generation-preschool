"use client";

import { useState, useEffect, useRef } from "react";
import {
    CheckCircle2,
    MessageCircle,
    Loader2,
    Tag,
    ChevronDown,
    Check,
    Calendar,
    Clock,
} from "lucide-react";
import { toast } from "sonner";
import siteData from "@/data/siteData.json";

type ContactFormProps = {
    initialOfferCode?: string;
};

type CustomSelectProps = {
    label: string;
    value: string;
    options: string[];
    onChange: (val: string) => void;
    icon?: React.ReactNode;
};

function CustomSelect({ label, value, options, onChange, icon }: CustomSelectProps) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div ref={ref} className="relative">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#0d2f63]/80 mb-1.5">
                {label}
            </label>
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className={`w-full px-4 py-3 rounded-xl border text-sm flex items-center justify-between gap-2 text-left transition cursor-pointer ${open
                        ? "bg-white border-[#54855a] ring-2 ring-[#54855a]/15"
                        : "bg-[#fcfaf1] border-[#0d2f63]/15 hover:border-[#f59009]"
                    }`}
            >
                <span className="flex items-center gap-2 font-semibold text-[#1e2d3d] truncate">
                    {icon}
                    {value}
                </span>
                <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#0d2f63]/60 transition-transform ${open ? "rotate-180 text-[#54855a]" : ""
                        }`}
                />
            </button>

            {open && (
                <ul
                    role="listbox"
                    className="absolute z-30 mt-2 w-full rounded-2xl bg-white border border-[#0d2f63]/12 shadow-[0_18px_40px_rgba(13,47,99,0.14)] p-1.5 space-y-0.5 max-h-60 overflow-y-auto"
                >
                    {options.map((opt) => {
                        const selected = opt === value;
                        return (
                            <li key={opt}>
                                <button
                                    type="button"
                                    role="option"
                                    aria-selected={selected}
                                    onClick={() => {
                                        onChange(opt);
                                        setOpen(false);
                                    }}
                                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm flex items-center justify-between gap-2 text-left transition cursor-pointer ${selected
                                            ? "bg-[#eef6ea] text-[#54855a] font-bold"
                                            : "text-[#1e2d3d] hover:bg-[#fcfaf1] font-medium"
                                        }`}
                                >
                                    <span>{opt}</span>
                                    {selected && <Check className="w-4 h-4 shrink-0 text-[#54855a]" />}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

function getFormattedDateOffset(daysAhead: number) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toISOString().split("T")[0];
}

function getNextWeekday(targetDay: number) {
    const d = new Date();
    const diff = (targetDay - d.getDay() + 7) % 7 || 7;
    d.setDate(d.getDate() + diff);
    return d.toISOString().split("T")[0];
}

export default function ContactForm({ initialOfferCode = "" }: ContactFormProps) {
    const [today, setToday] = useState("");
    const [quickDates, setQuickDates] = useState<{ label: string; value: string }[]>([]);

    const programOptions = siteData.programs.map((p) => `${p.name} (${p.age})`);

    const [form, setForm] = useState({
        parentName: "",
        phone: "",
        childName: "",
        childAge: siteData.ageOptions[0],
        program: programOptions[0],
        visitDate: "",
        visitTime: siteData.visitTimeSlots[0],
        offerCode: initialOfferCode,
        message: "",
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        const t = new Date().toISOString().split("T")[0];
        const qd = [
            { label: "Tomorrow", value: getFormattedDateOffset(1) },
            { label: "This Saturday", value: getNextWeekday(6) },
            { label: "Next Monday", value: getNextWeekday(1) },
        ];
        setToday(t);
        setQuickDates(qd);
        setForm((prev) => (prev.visitDate ? prev : { ...prev, visitDate: qd[0].value }));
    }, []);

    useEffect(() => {
        if (initialOfferCode) {
            setForm((prev) => ({ ...prev, offerCode: initialOfferCode }));
        }
    }, [initialOfferCode]);

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const waUrl = `https://wa.me/${siteData.brand.whatsapp}?text=${encodeURIComponent(
        `Hello ${siteData.brand.name}! I would like to schedule a campus tour.\n\n` +
        `Parent: ${form.parentName || "N/A"}\n` +
        `Phone: ${form.phone || "N/A"}\n` +
        `Child: ${form.childName || "N/A"} (${form.childAge})\n` +
        `Program: ${form.program}\n` +
        `Preferred Visit: ${form.visitDate || "Flexible"} · ${form.visitTime}\n` +
        (form.offerCode ? `Offer Code: ${form.offerCode}\n` : "") +
        `Message: ${form.message || "Requesting campus visit details."}`
    )}`;

    const formatPhoneInput = (raw: string) => {
        const digits = raw.replace(/\D/g, "").slice(0, 10);
        if (digits.length > 5) {
            return `${digits.slice(0, 5)} ${digits.slice(5)}`;
        }
        return digits;
    };

    const validateForm = () => {
        const nextErrors: Record<string, string> = {};
        const phoneDigits = form.phone.replace(/\D/g, "");

        if (!form.parentName.trim() || form.parentName.trim().length < 2) {
            nextErrors.parentName = "Please enter the parent's full name.";
        }
        if (phoneDigits.length !== 10) {
            nextErrors.phone = "Please enter a valid 10-digit mobile number.";
        }
        if (!form.childName.trim() || form.childName.trim().length < 2) {
            nextErrors.childName = "Please enter your child's name.";
        }
        if (form.visitDate && today && form.visitDate < today) {
            nextErrors.visitDate = "Please select today or a future date.";
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) {
            toast.error("Please check the highlighted fields and try again.");
            return;
        }

        setLoading(true);
        setStatus("idle");

        const payload = {
            ...form,
            phone: `+91 ${form.phone.replace(/\D/g, "")}`,
        };

        try {
            const res = await fetch("/api/submit-enquiry", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(data.error || "Unable to save enquiry right now.");
            }
            setStatus("success");
            toast.success("Campus tour request saved! We'll contact you shortly.");
        } catch (err) {
            const msg =
                err instanceof Error ? err.message : "Unable to save enquiry right now.";
            setStatus("error");
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const inputCls =
        "w-full px-4 py-3 rounded-xl border border-[#0d2f63]/15 bg-[#fcfaf1] focus:bg-white focus:outline-none focus:border-[#54855a] focus:ring-2 focus:ring-[#54855a]/15 text-sm font-semibold text-[#1e2d3d] transition";
    const labelCls =
        "block text-xs font-extrabold uppercase tracking-wider text-[#0d2f63]/80 mb-1.5";

    return (
        <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-9 rounded-[32px] bg-white border border-[#0d2f63]/10 shadow-[0_20px_50px_rgba(13,47,99,0.08)] space-y-5"
        >
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-[#0d2f63]">
                    Schedule Your Campus Tour
                </h3>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef6ea] text-[#54855a] text-[11px] font-bold">
                    <span className="w-2 h-2 rounded-full bg-[#54855a]" />
                    Instant WhatsApp Follow-Up
                </span>
            </div>

            {form.offerCode && (
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#fff4ea] border border-dashed border-[#f59009] text-xs sm:text-sm font-bold text-[#b85d00]">
                    <Tag className="w-4 h-4 text-[#f59009] shrink-0" />
                    <span>
                        Early Bird Offer Applied: <strong>{form.offerCode}</strong> (15% Off Registration + Free Discovery Kit)
                    </span>
                </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
                <div>
                    <label className={labelCls}>Parent / Guardian Name *</label>
                    <input
                        value={form.parentName}
                        onChange={(e) => {
                            setForm({ ...form, parentName: e.target.value });
                            if (errors.parentName) setErrors({ ...errors, parentName: "" });
                        }}
                        className={`${inputCls} ${errors.parentName ? "!border-red-400 !ring-red-100" : ""}`}
                        placeholder="e.g., Saran Kumar"
                    />
                    {errors.parentName && (
                        <p className="mt-1 text-xs font-semibold text-red-500">{errors.parentName}</p>
                    )}
                </div>
                <div>
                    <label className={labelCls}>WhatsApp / Mobile Number *</label>
                    <div className="relative flex items-center">
                        <span className="absolute left-3.5 text-sm font-bold text-[#0d2f63]/70 select-none">
                            +91
                        </span>
                        <input
                            type="tel"
                            inputMode="numeric"
                            maxLength={11}
                            value={form.phone}
                            onChange={(e) => {
                                setForm({ ...form, phone: formatPhoneInput(e.target.value) });
                                if (errors.phone) setErrors({ ...errors, phone: "" });
                            }}
                            className={`${inputCls} pl-12 ${errors.phone ? "!border-red-400 !ring-red-100" : ""}`}
                            placeholder="98765 43210"
                        />
                    </div>
                    {errors.phone && (
                        <p className="mt-1 text-xs font-semibold text-red-500">{errors.phone}</p>
                    )}
                </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
                <div>
                    <label className={labelCls}>Child&apos;s Name *</label>
                    <input
                        value={form.childName}
                        onChange={(e) => {
                            setForm({ ...form, childName: e.target.value });
                            if (errors.childName) setErrors({ ...errors, childName: "" });
                        }}
                        className={`${inputCls} ${errors.childName ? "!border-red-400 !ring-red-100" : ""}`}
                        placeholder="e.g., Aarav"
                    />
                    {errors.childName && (
                        <p className="mt-1 text-xs font-semibold text-red-500">{errors.childName}</p>
                    )}
                </div>
                <CustomSelect
                    label="Child's Age *"
                    value={form.childAge}
                    options={siteData.ageOptions}
                    onChange={(val) => setForm({ ...form, childAge: val })}
                />
            </div>

            <CustomSelect
                label="Program Interested In *"
                value={form.program}
                options={programOptions}
                onChange={(val) => setForm({ ...form, program: val })}
            />

            {/* Upgraded Date Picker with Quick-Pick Chips */}
            <div className="grid sm:grid-cols-2 gap-4">
                <div>
                    <label className={labelCls}>Preferred Visit Date</label>
                    <div className="relative">
                        <Calendar className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#f59009]" />
                        <input
                            type="date"
                            min={today}
                            value={form.visitDate}
                            onChange={(e) => setForm({ ...form, visitDate: e.target.value })}
                            className={`${inputCls} pl-10 cursor-pointer`}
                        />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                        {quickDates.map((qd) => {
                            const active = form.visitDate === qd.value;
                            return (
                                <button
                                    key={qd.label}
                                    type="button"
                                    onClick={() => setForm({ ...form, visitDate: qd.value })}
                                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${active
                                            ? "bg-[#f59009] text-white shadow-sm"
                                            : "bg-[#fcfaf1] text-[#0d2f63]/75 border border-[#0d2f63]/10 hover:border-[#f59009]"
                                        }`}
                                >
                                    {qd.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <CustomSelect
                    label="Preferred Time Slot"
                    value={form.visitTime}
                    options={siteData.visitTimeSlots}
                    onChange={(val) => setForm({ ...form, visitTime: val })}
                    icon={<Clock className="w-4 h-4 text-[#54855a] shrink-0" />}
                />
            </div>

            <div>
                <label className={labelCls}>Anything you&apos;d like us to know?</label>
                <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={inputCls}
                    placeholder="Tell us about your child or any questions you have..."
                />
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full btn-dashed-primary text-base !py-3.5 cursor-pointer disabled:opacity-60"
            >
                {loading ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" /> Submitting Request...
                    </>
                ) : (
                    <span>Request Campus Visit</span>
                )}
            </button>

            {status === "success" && (
                <div className="p-4 rounded-2xl bg-[#eef6ea] text-[#54855a] text-sm font-semibold space-y-3">
                    <p className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        Thank you! Your campus visit request has been received.
                    </p>
                    <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] text-white font-bold text-xs hover:bg-[#1fb857] transition"
                    >
                        <MessageCircle className="w-4 h-4" />
                        Send Instant Confirmation on WhatsApp →
                    </a>
                </div>
            )}

            {status === "error" && (
                <div className="p-4 rounded-2xl bg-[#fff4ea] border border-[#f59009]/40 text-sm text-[#1e2d3d] space-y-2">
                    <p className="font-semibold">
                        You can also confirm your tour instantly with our coordinator on WhatsApp:
                    </p>
                    <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] text-white font-bold text-xs hover:bg-[#1fb857] transition"
                    >
                        <MessageCircle className="w-4 h-4" />
                        Confirm on WhatsApp →
                    </a>
                </div>
            )}
        </form>
    );
}
