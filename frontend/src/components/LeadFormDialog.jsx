import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useSite } from "@/context/SiteContext";
import { saveLeadLocally } from "@/lib/api";
import { toast } from "sonner";
import { ArrowUpRight, Check, ExternalLink } from "lucide-react";

const INDUSTRIES = [
  "Supply Chain / Logistics",
  "Family-Owned / Manufacturing",
  "E-commerce / Retail",
  "Fintech / Finance",
  "Early-Stage Startup",
  "EdTech / Coaching",
  "Other",
];

export default function LeadFormDialog() {
  const { leadOpen, setLeadOpen, calendlyUrl } = useSite();
  const [form, setForm] = useState({
    name: "", email: "", company: "", role: "", industry: "", challenge: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const reset = () => {
    setForm({ name: "", email: "", company: "", role: "", industry: "", challenge: "" });
    setSuccess(false);
    setLoading(false);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.company || form.challenge.length < 5) {
      toast.error("Please fill the required fields.");
      return;
    }
    setLoading(true);
    try {
      saveLeadLocally(form);
      setSuccess(true);
      toast.success("Thanks, we will reach out within a day.");
    } catch (err) {
      toast.error("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={leadOpen}
      onOpenChange={(v) => {
        setLeadOpen(v);
        if (!v) setTimeout(reset, 300);
      }}
    >
      <DialogContent
        data-testid="lead-dialog"
        className="bg-bone border border-stone text-espresso max-w-2xl rounded-none p-0 overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-5">
          <div className="hidden md:block md:col-span-2 bg-espresso text-bone p-8 relative">
            <div className="text-[11px] uppercase tracking-[0.22em] text-bone/50">Discovery Call</div>
            <div className="font-serif text-4xl leading-[0.95] mt-4">
              Thirty minutes,<br />
              an honest<br />
              <span className="italic">conversation.</span>
              <span className="inline-block w-2 h-2 bg-lime rounded-full ml-1 align-top mt-2" />
            </div>
            <ul className="mt-8 space-y-3 text-sm text-bone/80">
              <li className="flex items-start gap-2"><Check size={14} className="text-lime mt-1" /> We walk through your operations, not a pitch deck</li>
              <li className="flex items-start gap-2"><Check size={14} className="text-lime mt-1" /> You leave with a clear view of the ROI levers</li>
              <li className="flex items-start gap-2"><Check size={14} className="text-lime mt-1" /> If we move forward, it is sprint based and ROI first</li>
              <li className="flex items-start gap-2"><Check size={14} className="text-lime mt-1" /> Founder led, not a sales representative</li>
            </ul>
            <div className="absolute bottom-8 left-8 right-8 text-[10px] uppercase tracking-[0.22em] text-bone/40 font-mono">
              Suhail Barot / Founder
            </div>
          </div>

          <div className="md:col-span-3 p-8 md:p-10">
            {!success ? (
              <>
                <DialogHeader>
                  <DialogTitle className="font-serif text-3xl tracking-tight text-espresso">
                    Tell us what you are trying to solve.
                  </DialogTitle>
                  <DialogDescription className="text-umber text-sm mt-2">
                    A real person reads this. No mailing lists, no spam, just a short reply and a call.
                  </DialogDescription>
                </DialogHeader>

                <form onSubmit={onSubmit} className="mt-6 space-y-5" data-testid="lead-form">
                  <Field label="Name *" testid="lead-name">
                    <input type="text" required value={form.name} onChange={update("name")} data-testid="lead-input-name" className="w-full bg-transparent border-b border-espresso/30 focus:border-terracotta focus:outline-none py-2 text-base" />
                  </Field>
                  <div className="grid grid-cols-2 gap-5">
                    <Field label="Work email *" testid="lead-email">
                      <input type="email" required value={form.email} onChange={update("email")} data-testid="lead-input-email" className="w-full bg-transparent border-b border-espresso/30 focus:border-terracotta focus:outline-none py-2 text-base" />
                    </Field>
                    <Field label="Company *" testid="lead-company">
                      <input type="text" required value={form.company} onChange={update("company")} data-testid="lead-input-company" className="w-full bg-transparent border-b border-espresso/30 focus:border-terracotta focus:outline-none py-2 text-base" />
                    </Field>
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <Field label="Role" testid="lead-role">
                      <input type="text" value={form.role} onChange={update("role")} data-testid="lead-input-role" placeholder="Founder / COO / MD" className="w-full bg-transparent border-b border-espresso/30 focus:border-terracotta focus:outline-none py-2 text-base placeholder:text-umber/50" />
                    </Field>
                    <Field label="Industry" testid="lead-industry">
                      <select value={form.industry} onChange={update("industry")} data-testid="lead-input-industry" className="w-full bg-transparent border-b border-espresso/30 focus:border-terracotta focus:outline-none py-2 text-base">
                        <option value="">Select…</option>
                        {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
                      </select>
                    </Field>
                  </div>
                  <Field label="Biggest AI challenge *" testid="lead-challenge">
                    <textarea required rows={3} value={form.challenge} onChange={update("challenge")} data-testid="lead-input-challenge" placeholder="e.g. fragmented spreadsheet workflows, manual CRM, forecast accuracy" className="w-full bg-transparent border-b border-espresso/30 focus:border-terracotta focus:outline-none py-2 text-base resize-none placeholder:text-umber/50" />
                  </Field>

                  <button type="submit" disabled={loading} data-testid="lead-submit" className="w-full inline-flex items-center justify-center gap-3 bg-espresso text-bone px-6 py-4 text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-terracotta transition-colors disabled:opacity-50">
                    {loading ? "Sending…" : "Request Discovery Call"}
                    <ArrowUpRight size={14} />
                  </button>
                </form>
              </>
            ) : (
              <div className="py-10 text-center" data-testid="lead-success">
                <div className="w-12 h-12 mx-auto bg-lime/20 flex items-center justify-center">
                  <Check size={22} className="text-espresso" />
                </div>
                <h3 className="font-serif text-3xl mt-6">Got it, thanks.</h3>
                <p className="text-umber text-sm mt-2 max-w-sm mx-auto">
                  Your note is with us. Pick a time that works for you and we will read it before the call.
                </p>
                <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" data-testid="lead-calendly-link" className="mt-8 inline-flex items-center gap-2 bg-espresso text-bone px-6 py-4 text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-terracotta transition-colors">
                  Open Calendar <ExternalLink size={14} />
                </a>
                <button onClick={() => setLeadOpen(false)} className="block mx-auto mt-4 text-[11px] uppercase tracking-[0.22em] text-umber hover:text-espresso">
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, children, testid }) {
  return (
    <label className="block" data-testid={testid}>
      <div className="text-[10px] uppercase tracking-[0.22em] text-umber mb-1">{label}</div>
      {children}
    </label>
  );
}
