import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { TrendingUp, TrendingDown } from "lucide-react";

interface BirthDetails {
  dateOfBirth: string;
  timeOfBirth: string;
  placeOfBirth: string;
  investmentType: "short-term" | "long-term";
  investmentAmount: string;
}

interface Props {
  onSubmit: (details: BirthDetails) => void;
  isLoading: boolean;
}

export const BirthDetailsForm = ({ onSubmit, isLoading }: Props) => {
  const [formData, setFormData] = useState<BirthDetails>({
    dateOfBirth: "",
    timeOfBirth: "",
    placeOfBirth: "",
    investmentType: "long-term",
    investmentAmount: "",
  });
  const [dateComponents, setDateComponents] = useState({ day: "", month: "", year: "" });
  const [timeComponents, setTimeComponents] = useState({ hour: "", minute: "", period: "AM" });
  const [touched, setTouched] = useState<{[k: string]: boolean}>({});
  const [errors, setErrors] = useState<{[k: string]: string}>({});

  function validate(fields = formData, date = dateComponents, time = timeComponents) {
    const errs: {[k: string]: string} = {};
    if (!fields.placeOfBirth) errs.placeOfBirth = "Place of birth is required.";
    if (!fields.investmentAmount || Number(fields.investmentAmount) < 5000) errs.investmentAmount = "Minimum amount is 5000 INR.";
    if (!date.day || !date.month || !date.year) errs.dateOfBirth = "Complete date of birth required.";
    if (!time.hour || !time.minute) errs.timeOfBirth = "Complete time of birth required.";
    return errs;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dateOfBirth = dateComponents.day && dateComponents.month && dateComponents.year 
      ? `${dateComponents.year}-${dateComponents.month.padStart(2, '0')}-${dateComponents.day.padStart(2, '0')}` : "";
    const timeOfBirth = timeComponents.hour && timeComponents.minute
      ? `${timeComponents.hour.padStart(2, '0')}:${timeComponents.minute.padStart(2, '0')}` : "";
    const finalFormData = { ...formData, dateOfBirth, timeOfBirth };
    const errs = validate(finalFormData, dateComponents, timeComponents);
    setErrors(errs);
    setTouched({ placeOfBirth: true, investmentAmount: true, dateOfBirth: true, timeOfBirth: true });
    if (Object.keys(errs).length === 0) onSubmit(finalFormData);
  };

  function handleBlur(field: string) {
    setTouched(t => ({ ...t, [field]: true }));
    setErrors(validate());
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-gray-700 font-medium">Name*</Label>
            <Input id="name" type="text" placeholder="Enter your full name" className="astro-input" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="pob" className="text-gray-700 font-medium">Place of Birth</Label>
            <Input id="pob" type="text" placeholder="City, Country" value={formData.placeOfBirth} onChange={e => setFormData({ ...formData, placeOfBirth: e.target.value })} onBlur={() => handleBlur('placeOfBirth')} className={`astro-input ${touched.placeOfBirth && errors.placeOfBirth ? 'ring-2 ring-red-400 border-red-400' : ''}`} required aria-invalid={!!errors.placeOfBirth} aria-describedby="pob-error" />
            {touched.placeOfBirth && errors.placeOfBirth && <div className="text-red-500 text-xs mt-1 mb-2" id="pob-error" aria-live="polite">{errors.placeOfBirth}</div>}
          </div>
        </div>
        <div className="space-y-2">
          <Label className="text-gray-700 font-medium">Gender</Label>
          <RadioGroup className="flex gap-6">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="male" id="male" />
              <Label htmlFor="male" className="text-gray-700">Male</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="female" id="female" />
              <Label htmlFor="female" className="text-gray-700">Female</Label>
            </div>
          </RadioGroup>
        </div>
        <div className="space-y-2">
          <Label className="text-gray-700 font-medium">Date of Birth</Label>
          <div className="grid grid-cols-3 gap-2">
            <select className={`astro-input py-2 ${touched.dateOfBirth && errors.dateOfBirth ? 'ring-2 ring-red-400 border-red-400' : ''}`} value={dateComponents.day} onChange={e => setDateComponents({ ...dateComponents, day: e.target.value })} onBlur={() => handleBlur('dateOfBirth')} required aria-invalid={!!errors.dateOfBirth} aria-describedby="dob-error">
              <option value="">Day</option>
              {Array.from({length: 31}, (_, i) => i + 1).map(day => (<option key={day} value={day}>{day}</option>))}
            </select>
            <select className={`astro-input py-2 ${touched.dateOfBirth && errors.dateOfBirth ? 'ring-2 ring-red-400 border-red-400' : ''}`} value={dateComponents.month} onChange={e => setDateComponents({ ...dateComponents, month: e.target.value })} onBlur={() => handleBlur('dateOfBirth')} required aria-invalid={!!errors.dateOfBirth} aria-describedby="dob-error">
              <option value="">Month</option>
              {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month, i) => (<option key={i} value={(i + 1).toString()}>{month}</option>))}
            </select>
            <select className={`astro-input py-2 ${touched.dateOfBirth && errors.dateOfBirth ? 'ring-2 ring-red-400 border-red-400' : ''}`} value={dateComponents.year} onChange={e => setDateComponents({ ...dateComponents, year: e.target.value })} onBlur={() => handleBlur('dateOfBirth')} required aria-invalid={!!errors.dateOfBirth} aria-describedby="dob-error">
              <option value="">Year</option>
              {Array.from({length: 50}, (_, i) => 2024 - i).map(year => (<option key={year} value={year.toString()}>{year}</option>))}
            </select>
          </div>
          {touched.dateOfBirth && errors.dateOfBirth && <div className="text-red-500 text-xs mt-1 mb-2" id="dob-error" aria-live="polite">{errors.dateOfBirth}</div>}
        </div>
        <div className="space-y-2">
          <Label className="text-gray-700 font-medium">Time of Birth</Label>
          <div className="grid grid-cols-3 gap-2">
            <select className={`astro-input py-2 ${touched.timeOfBirth && errors.timeOfBirth ? 'ring-2 ring-red-400 border-red-400' : ''}`} value={timeComponents.hour} onChange={e => setTimeComponents({ ...timeComponents, hour: e.target.value })} onBlur={() => handleBlur('timeOfBirth')} required aria-invalid={!!errors.timeOfBirth} aria-describedby="tob-error">
              <option value="">Hour</option>
              {Array.from({length: 12}, (_, i) => i + 1).map(hour => (<option key={hour} value={hour.toString()}>{hour}</option>))}
            </select>
            <select className={`astro-input py-2 ${touched.timeOfBirth && errors.timeOfBirth ? 'ring-2 ring-red-400 border-red-400' : ''}`} value={timeComponents.minute} onChange={e => setTimeComponents({ ...timeComponents, minute: e.target.value })} onBlur={() => handleBlur('timeOfBirth')} required aria-invalid={!!errors.timeOfBirth} aria-describedby="tob-error">
              <option value="">Minute</option>
              {Array.from({length: 60}, (_, i) => i).map(minute => (<option key={minute} value={minute.toString()}>{minute.toString().padStart(2, '0')}</option>))}
            </select>
            <select className="astro-input py-2" value={timeComponents.period} onChange={e => setTimeComponents({ ...timeComponents, period: e.target.value })}>
              <option value="AM">AM</option>
              <option value="PM">PM</option>
            </select>
          </div>
          {touched.timeOfBirth && errors.timeOfBirth && <div className="text-red-500 text-xs mt-1 mb-2" id="tob-error" aria-live="polite">{errors.timeOfBirth}</div>}
        </div>
        <div className="space-y-4">
          <Label className="text-gray-700 font-medium">Investment Horizon</Label>
          <RadioGroup value={formData.investmentType} onValueChange={value => setFormData({ ...formData, investmentType: value as any })} className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2 astro-card p-4 rounded-lg">
              <RadioGroupItem value="short-term" id="short-term" />
              <Label htmlFor="short-term" className="flex items-center gap-2 cursor-pointer text-gray-700">
                <TrendingUp className="h-4 w-4 text-secondary" />
                Short Term (1-6 months)
              </Label>
            </div>
            <div className="flex items-center space-x-2 astro-card p-4 rounded-lg">
              <RadioGroupItem value="long-term" id="long-term" />
              <Label htmlFor="long-term" className="flex items-center gap-2 cursor-pointer text-gray-700">
                <TrendingDown className="h-4 w-4 text-primary" />
                Long Term (1+ years)
              </Label>
            </div>
          </RadioGroup>
        </div>
        <div className="space-y-2">
          <Label htmlFor="amount" className="text-gray-700 font-medium">Investment Amount (INR)</Label>
          <Input id="amount" type="number" placeholder="50000" min="5000" value={formData.investmentAmount} onChange={e => setFormData({ ...formData, investmentAmount: e.target.value })} onBlur={() => handleBlur('investmentAmount')} className={`astro-input ${touched.investmentAmount && errors.investmentAmount ? 'ring-2 ring-red-400 border-red-400' : ''}`} required aria-invalid={!!errors.investmentAmount} aria-describedby="amount-error" />
          {touched.investmentAmount && errors.investmentAmount && <div className="text-red-500 text-xs mt-1 mb-2" id="amount-error" aria-live="polite">{errors.investmentAmount}</div>}
        </div>
        <Button type="submit" className="purple-button w-full py-4 text-lg rounded-lg transition-transform duration-150 hover:scale-105 focus:ring-2 focus:ring-primary/50" disabled={isLoading}>
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Analyzing Your Portfolio...
            </div>
          ) : (
            <div className="flex items-center gap-2">
              Stock Report
            </div>
          )}
        </Button>
      </form>
    </div>
  );
};