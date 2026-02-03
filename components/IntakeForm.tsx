
import React, { useState, useRef } from 'react';
import { 
  Camera, Upload, CheckCircle, AlertCircle, Loader2, Search, FileText, 
  ArrowRight, ArrowLeft, SearchCheck, ClipboardCheck, Download, UserCheck, 
  ExternalLink, ChevronDown, ChevronUp, CheckSquare, Square
} from 'lucide-react';
import { performOCR } from '../services/geminiService';
import { PatientRecord, WorkflowType, UserRole, AuditLogEntry } from '../types';

interface IntakeFormProps {
  userRole: UserRole;
  userId: string;
  onNotifyClinic: (patientName: string) => void;
}

const IntakeForm: React.FC<IntakeFormProps> = ({ userRole, userId, onNotifyClinic }) => {
  const SAGE_GREEN = '#b5c53d';
  
  const [workflow, setWorkflow] = useState<WorkflowType | null>(null);
  const [step, setStep] = useState(0); 
  const [loading, setLoading] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState('');

  // Data
  const [formData, setFormData] = useState<Partial<PatientRecord & { 
    checkType: 'Eligibility' | 'Benefit',
    provider: string,
    eobCategory: string,
    paSearchTerm: string
  }>>({
    checkType: 'Eligibility',
    provider: '',
    eobCategory: '',
    paSearchTerm: ''
  });

  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [selectedCPTs, setSelectedCPTs] = useState<Set<string>>(new Set());
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(new Set());
  
  const [foundPatient, setFoundPatient] = useState<PatientRecord | null>(null);
  const [searchAttempted, setSearchAttempted] = useState(false);
  const [ocrStatus, setOcrStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const insuranceInputRef = useRef<HTMLInputElement>(null);

  const handleWorkflowSelect = (type: WorkflowType) => {
    setWorkflow(type);
    setStep(1);
    setFoundPatient(null);
    setSearchAttempted(false);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setOcrStatus('processing');
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      try {
        const result = await performOCR(base64);
        setFormData(prev => ({ ...prev, ...result.data }));
        setOcrStatus('success');
      } catch (err) {
        setOcrStatus('error');
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePASearch = () => {
    setLoading(true);
    setSearchAttempted(true);
    setTimeout(() => {
      if (formData.paSearchTerm?.toLowerCase().includes('john')) {
        setFoundPatient({
          id: 'P-1001',
          firstName: 'John',
          lastName: 'Doe',
          dob: '1985-05-15',
          insuranceId: 'POL-9988',
          carrier: 'UHC',
          ehrAccountNumber: '123'
        });
      } else {
        setFoundPatient(null);
      }
      setLoading(false);
    }, 1000);
  };

  const toggleCategory = (cat: string) => {
    const next = new Set(selectedCategories);
    const nextCPTs = new Set(selectedCPTs);
    if (next.has(cat)) {
      next.delete(cat);
      // Also deselect associated CPTs
      BENEFIT_CATALOG[cat].forEach(cpt => nextCPTs.delete(cpt));
    } else {
      next.add(cat);
      BENEFIT_CATALOG[cat].forEach(cpt => nextCPTs.add(cpt));
    }
    setSelectedCategories(next);
    setSelectedCPTs(nextCPTs);
  };

  const toggleCPT = (cpt: string) => {
    const next = new Set(selectedCPTs);
    if (next.has(cpt)) next.delete(cpt);
    else next.add(cpt);
    setSelectedCPTs(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const ref = `MS-${Math.floor(100000 + Math.random() * 900000)}`;
    setTimeout(() => {
      setReferenceNumber(ref);
      onNotifyClinic(formData.firstName || 'Patient');
      setStep(99); 
      setLoading(false);
    }, 1500);
  };

  const BENEFIT_CATALOG: Record<string, string[]> = {
    'Office Visits': ['99203 - Level 3 New', '99214 - Level 4 Est'],
    'Diagnostic Imaging': ['72141 - MRI Spine', '73721 - MRI Knee'],
    'Physical Therapy': ['97110 - Therapeutic Exercise', '97140 - Manual Therapy'],
    'Surgical Procedures': ['29881 - Knee Arthroscopy', '63030 - Laminotomy']
  };

  if (step === 0) {
    return (
      <div className="max-w-4xl mx-auto py-12 animate-in fade-in zoom-in-95">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-slate-900">Intake</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.values(WorkflowType).map((type) => (
            <button
              key={type}
              onClick={() => handleWorkflowSelect(type)}
              className="p-10 bg-white border border-slate-200 rounded-none text-center hover:border-black transition-all hover:shadow-xl flex flex-col items-center justify-center space-y-4 group"
            >
              <h3 className="text-xl font-bold text-slate-900">{type}</h3>
              <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-black" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="bg-white rounded-none shadow-2xl border border-slate-100 overflow-hidden">
        {step !== 99 && (
          <div className="bg-slate-50 px-8 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button onClick={() => setStep(0)} className="p-2 hover:bg-white text-slate-400"><ArrowLeft className="w-5 h-5" /></button>
              <span className="text-lg font-bold text-slate-900">{workflow}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-8">
          {/* ELIGIBILITY VERIFICATION FLOW */}
          {step !== 99 && workflow === WorkflowType.EV && (
            <>
              {step === 1 && (
                <div className="space-y-8 animate-in fade-in">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div onClick={() => fileInputRef.current?.click()} className="border-2 border-dashed border-slate-200 p-10 text-center hover:border-black transition-all cursor-pointer">
                      <Camera className="w-8 h-8 mx-auto text-slate-300 mb-4" />
                      <p className="font-bold">Scan ID or Card</p>
                      <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileUpload} />
                    </div>
                    <div onClick={() => insuranceInputRef.current?.click()} className="border-2 border-dashed border-slate-200 p-10 text-center hover:border-black transition-all cursor-pointer">
                      <Upload className="w-8 h-8 mx-auto text-slate-300 mb-4" />
                      <p className="font-bold">Upload Insurance Card</p>
                      <input ref={insuranceInputRef} type="file" className="hidden" onChange={handleFileUpload} />
                    </div>
                  </div>
                  {ocrStatus === 'success' && <div className="bg-green-50 p-4 border border-green-100 text-green-700 text-sm font-bold">Document data captured and pre-filled below.</div>}
                  
                  <div className="space-y-6">
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Demographics</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <input placeholder="First Name *" required value={formData.firstName || ''} onChange={e=>setFormData({...formData, firstName:e.target.value})} className="border p-3 rounded-none w-full" />
                      <input placeholder="Last Name *" required value={formData.lastName || ''} onChange={e=>setFormData({...formData, lastName:e.target.value})} className="border p-3 rounded-none w-full" />
                      <input placeholder="Middle Name" value={formData.middleName || ''} onChange={e=>setFormData({...formData, middleName:e.target.value})} className="border p-3 rounded-none w-full" />
                      <input placeholder="Date of Birth * (YYYY-MM-DD)" required value={formData.dob || ''} onChange={e=>setFormData({...formData, dob:e.target.value})} className="border p-3 rounded-none w-full" />
                      <input placeholder="EHR Account Number" value={formData.ehrAccountNumber || ''} onChange={e=>setFormData({...formData, ehrAccountNumber:e.target.value})} className="border p-3 rounded-none w-full" />
                      <input placeholder="Case Name" value={formData.caseName || ''} onChange={e=>setFormData({...formData, caseName:e.target.value})} className="border p-3 rounded-none w-full" />
                    </div>
                  </div>
                  <div className="flex justify-end pt-4">
                    <button type="button" onClick={()=>setStep(2)} className="bg-black text-white px-8 py-3 font-bold">Insurance Details</button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-in fade-in">
                  <h3 className="text-sm font-black uppercase text-slate-400">Primary Insurance</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <input placeholder="Insurance Carrier *" required value={formData.carrier || ''} onChange={e=>setFormData({...formData, carrier:e.target.value})} className="border p-3 rounded-none w-full" />
                    <input placeholder="Policy ID *" required value={formData.insuranceId || ''} onChange={e=>setFormData({...formData, insuranceId:e.target.value})} className="border p-3 rounded-none w-full" />
                    <input placeholder="Group Number" value={formData.groupNumber || ''} onChange={e=>setFormData({...formData, groupNumber:e.target.value})} className="border p-3 rounded-none w-full" />
                    <input placeholder="Subscriber Name *" required value={formData.subscriberName || ''} onChange={e=>setFormData({...formData, subscriberName:e.target.value})} className="border p-3 rounded-none w-full" />
                  </div>
                  <label className="flex items-center space-x-2 cursor-pointer p-4 bg-slate-50 border border-slate-100">
                    <input type="checkbox" checked={formData.hasSecondaryInsurance} onChange={e=>setFormData({...formData, hasSecondaryInsurance:e.target.checked})} className="rounded text-black focus:ring-0" />
                    <span className="font-bold text-sm">Add Secondary Insurance</span>
                  </label>
                  {formData.hasSecondaryInsurance && (
                    <div className="grid grid-cols-2 gap-4 border-l-4 border-slate-200 pl-6 mt-4">
                      <input placeholder="Secondary Carrier *" required={formData.hasSecondaryInsurance} value={formData.secondaryCarrier || ''} onChange={e=>setFormData({...formData, secondaryCarrier:e.target.value})} className="border p-3 rounded-none w-full" />
                      <input placeholder="Secondary Policy ID *" required={formData.hasSecondaryInsurance} value={formData.secondaryPolicyId || ''} onChange={e=>setFormData({...formData, secondaryPolicyId:e.target.value})} className="border p-3 rounded-none w-full" />
                    </div>
                  )}
                  <div className="flex justify-between pt-8">
                    <button type="button" onClick={()=>setStep(1)} className="text-slate-400 font-bold">Back</button>
                    <button type="button" onClick={()=>setStep(3)} className="bg-black text-white px-8 py-3 font-bold">Provider & Check</button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6 animate-in fade-in">
                  <div className="space-y-4">
                    <label className="block text-xs font-black uppercase text-slate-400 mb-1">Select Provider *</label>
                    <select required value={formData.provider || ''} onChange={e=>setFormData({...formData, provider:e.target.value})} className="w-full border p-3 rounded-none">
                      <option value="">Choose Physician...</option>
                      <option value="dr-smith">Dr. Smith - Orthopedics</option>
                      <option value="dr-jones">Dr. Jones - Neurology</option>
                    </select>

                    <div className="flex space-x-6 p-6 bg-slate-50 border border-slate-100">
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input type="radio" name="checkType" checked={formData.checkType === 'Eligibility'} onChange={()=>setFormData({...formData, checkType: 'Eligibility'})} className="text-black focus:ring-0" />
                        <span className="font-bold">Eligibility Check</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input type="radio" name="checkType" checked={formData.checkType === 'Benefit'} onChange={()=>setFormData({...formData, checkType: 'Benefit'})} className="text-black focus:ring-0" />
                        <span className="font-bold">Benefit Check</span>
                      </label>
                    </div>

                    {formData.checkType === 'Benefit' && (
                      <div className="space-y-4 pt-4">
                        <h4 className="text-xs font-black uppercase text-slate-400">Benefit Categories & CPT Codes</h4>
                        {Object.keys(BENEFIT_CATALOG).map(cat => (
                          <div key={cat} className="border border-slate-100 overflow-hidden">
                            <div className="flex items-center justify-between p-4 bg-slate-50">
                              <div className="flex items-center space-x-3">
                                <button type="button" onClick={() => toggleCategory(cat)}>
                                  {selectedCategories.has(cat) ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                                </button>
                                <span className="font-bold text-sm">{cat}</span>
                              </div>
                              <button type="button" onClick={() => {
                                const next = new Set(expandedCategories);
                                if (next.has(cat)) next.delete(cat); else next.add(cat);
                                setExpandedCategories(next);
                              }}>
                                {expandedCategories.has(cat) ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                              </button>
                            </div>
                            {expandedCategories.has(cat) && (
                              <div className="p-4 space-y-2 bg-white border-t border-slate-50">
                                {BENEFIT_CATALOG[cat].map(cpt => (
                                  <label key={cpt} className="flex items-center space-x-2 cursor-pointer pl-6 text-xs text-slate-600">
                                    <input type="checkbox" checked={selectedCPTs.has(cpt)} onChange={() => toggleCPT(cpt)} className="rounded text-black" />
                                    <span>{cpt}</span>
                                  </label>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between pt-8">
                    <button type="button" onClick={()=>setStep(2)} className="text-slate-400 font-bold">Back</button>
                    <button type="submit" className="bg-black text-white px-12 py-3 font-bold shadow-xl">Submit Request</button>
                  </div>
                </div>
              )}
            </>
          )}

          {/* PRIOR AUTHORIZATION FLOW */}
          {step !== 99 && workflow === WorkflowType.PA && (
            <>
              {step === 1 && (
                <div className="space-y-8 animate-in fade-in text-center">
                  <h2 className="text-2xl font-bold">Patient Lookup</h2>
                  <div className="max-w-md mx-auto space-y-4">
                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input placeholder="Search Patient Name..." value={formData.paSearchTerm || ''} onChange={e=>setFormData({...formData, paSearchTerm:e.target.value})} className="w-full border p-4 pl-12 rounded-none focus:border-black outline-none" />
                    </div>
                    <button type="button" onClick={handlePASearch} className="w-full bg-black text-white p-4 font-bold flex items-center justify-center">
                      {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : "Verify Eligibility Status"}
                    </button>
                  </div>

                  {searchAttempted && foundPatient && (
                    <div className="bg-green-50 p-6 border border-green-200 animate-in zoom-in-95 mt-8 text-left flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-3 bg-green-200 rounded-lg"><UserCheck className="w-6 h-6 text-green-700" /></div>
                        <div>
                          <p className="font-bold text-green-900">{foundPatient.firstName} {foundPatient.lastName}</p>
                          <p className="text-xs text-green-700">Valid EV on file (Current Year)</p>
                        </div>
                      </div>
                      <button type="button" onClick={()=>setStep(2)} className="bg-green-600 text-white px-6 py-2 font-bold text-sm">Proceed to PA Intake</button>
                    </div>
                  )}

                  {searchAttempted && !foundPatient && !loading && (
                    <div className="bg-rose-50 p-8 border border-rose-200 animate-in zoom-in-95 mt-8">
                      <p className="text-rose-700 font-bold mb-4">No eligible patients found for the current calendar year.</p>
                      <button type="button" onClick={() => { setWorkflow(WorkflowType.EV); setStep(1); }} className="bg-rose-600 text-white px-8 py-3 font-bold shadow-lg">Start New Eligibility Verification</button>
                    </div>
                  )}
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8 animate-in fade-in">
                  <h3 className="text-xl font-bold border-b pb-4">Authorization Details</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-black uppercase text-slate-400 mb-2">Request Category</label>
                      <select className="w-full border p-3 rounded-none">
                        <option>Diagnostic Services</option>
                        <option>DME / Supplies</option>
                        <option>Surgery</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase text-slate-400 mb-2">Reference Link</label>
                      <a href="#" className="flex items-center space-x-2 text-blue-600 font-bold text-sm hover:underline py-3">
                        <ExternalLink className="w-4 h-4" />
                        <span>Resource Library (Required Forms)</span>
                      </a>
                    </div>
                  </div>
                  <div className="border-2 border-dashed border-slate-200 p-12 text-center bg-slate-50">
                    <Upload className="w-8 h-8 mx-auto text-slate-300 mb-4" />
                    <p className="font-bold">Upload documents</p>
                    <p className="text-xs text-slate-400 mt-2 italic">Clinical notes, prescriptions, and mandatory PA forms</p>
                  </div>
                  <div className="flex justify-between pt-8">
                    <button type="button" onClick={()=>setStep(1)} className="text-slate-400 font-bold">Back</button>
                    <button type="submit" className="bg-black text-white px-12 py-3 font-bold">Submit Authorization</button>
                  </div>
                </div>
              )}
            </>
          )}

          {/* PERSONAL INJURY FLOW */}
          {step !== 99 && workflow === WorkflowType.PI && (
            <div className="space-y-8 animate-in fade-in">
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="First Name *" required className="border p-3" onChange={e=>setFormData({...formData, firstName:e.target.value})} />
                <input placeholder="Last Name *" required className="border p-3" onChange={e=>setFormData({...formData, lastName:e.target.value})} />
                <input placeholder="Date of Accident *" required type="date" className="border p-3" onChange={e=>setFormData({...formData, dateOfAccident:e.target.value})} />
                <select required className="border p-3" onChange={e=>setFormData({...formData, caseType:e.target.value})}>
                  <option value="">Case Type *</option>
                  <option>Motor Vehicle Accident</option>
                  <option>Slip and Fall</option>
                  <option>Workplace Injury</option>
                </select>
              </div>

              <div className="space-y-4 pt-4">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest">Insurance Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="Insurance Company Name *" required className="border p-3" onChange={e=>setFormData({...formData, carrier:e.target.value})} />
                  <input placeholder="Insurance Claim Number *" required className="border p-3" onChange={e=>setFormData({...formData, insuranceClaimNumber:e.target.value})} />
                  <input placeholder="Insurance Phone" type="tel" className="border p-3" />
                  <input placeholder="Insurance Fax" type="tel" className="border p-3" />
                  <input placeholder="Insurance Email" type="email" className="border p-3" />
                  <input placeholder="Adjuster Phone" type="tel" className="border p-3" />
                  <input placeholder="Adjuster Fax" type="tel" className="border p-3" />
                  <input placeholder="Adjuster Email" type="email" className="border p-3" />
                  <input placeholder="PI/WC Claim Number" className="border p-3" />
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <label className="block text-sm font-bold">Does the patient have an attorney?</label>
                <div className="flex space-x-4">
                  <button type="button" onClick={()=>setFormData({...formData, hasAttorney:true})} className={`px-8 py-2 border ${formData.hasAttorney ? 'bg-black text-white' : 'bg-white'}`}>Yes</button>
                  <button type="button" onClick={()=>setFormData({...formData, hasAttorney:false})} className={`px-8 py-2 border ${formData.hasAttorney === false ? 'bg-black text-white' : 'bg-white'}`}>No</button>
                </div>
                {formData.hasAttorney && (
                  <div className="grid grid-cols-2 gap-4 border-l-4 border-slate-200 pl-6 animate-in slide-in-from-left-2">
                    <input placeholder="Attorney Name *" required className="border p-3" />
                    <input placeholder="Attorney Phone" className="border p-3" />
                    <input placeholder="Attorney Fax" className="border p-3" />
                    <input placeholder="Attorney Email" className="border p-3" />
                    <div className="col-span-2">
                      <label className="block text-xs font-bold mb-2">Was LOP sent to attorney?</label>
                      <div className="flex space-x-4">
                        <button type="button" className="px-6 py-1 border text-xs">Yes</button>
                        <button type="button" className="px-6 py-1 border text-xs">No</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4 pt-4">
                <label className="block text-sm font-bold">Does the patient have medical insurance?</label>
                <div className="flex space-x-4">
                  <button type="button" onClick={()=>setFormData({...formData, hasMedicalInsurance:true})} className={`px-8 py-2 border ${formData.hasMedicalInsurance ? 'bg-black text-white' : 'bg-white'}`}>Yes</button>
                  <button type="button" onClick={()=>setFormData({...formData, hasMedicalInsurance:false})} className={`px-8 py-2 border ${formData.hasMedicalInsurance === false ? 'bg-black text-white' : 'bg-white'}`}>No</button>
                </div>
                {formData.hasMedicalInsurance && (
                  <div className="grid grid-cols-2 gap-4 border-l-4 border-slate-200 pl-6 animate-in slide-in-from-left-2">
                    <input placeholder="Medical Carrier *" className="border p-3" />
                    <input placeholder="Policy ID *" className="border p-3" />
                  </div>
                )}
              </div>

              <div className="border-2 border-dashed border-slate-200 p-10 text-center">
                 <Upload className="w-8 h-8 mx-auto text-slate-300 mb-2" />
                 <p className="font-bold">Upload Incident or Injury Documentation</p>
              </div>

              <div className="flex justify-end pt-4">
                <button type="submit" className="bg-black text-white px-12 py-3 font-bold">Submit PI Intake</button>
              </div>
            </div>
          )}

          {/* EOB POSTING FLOW */}
          {step !== 99 && workflow === WorkflowType.POSTING && (
            <div className="space-y-8 animate-in fade-in text-center">
              <h2 className="text-2xl font-bold">Remittance Upload</h2>
              <div className="max-w-md mx-auto space-y-6">
                <div className="text-left">
                  <label className="block text-xs font-black uppercase text-slate-400 mb-2">Category (Optional)</label>
                  <select className="w-full border p-3 rounded-none" value={formData.eobCategory} onChange={e=>setFormData({...formData, eobCategory:e.target.value})}>
                    <option value="">Select Category...</option>
                    <option>Credentialing</option>
                    <option>Payer Communications</option>
                    <option>Verifications</option>
                    <option>Standard Remit</option>
                  </select>
                </div>
                <div className="border-2 border-dashed border-slate-200 p-16 bg-slate-50 hover:border-black cursor-pointer transition-all">
                  <FileText className="w-10 h-10 mx-auto text-slate-300 mb-4" />
                  <p className="font-bold">Upload EOB Document</p>
                </div>
                <button type="submit" className="w-full bg-black text-white p-4 font-bold shadow-xl">Submit for Processing</button>
              </div>
            </div>
          )}

          {/* SUCCESS SCREEN */}
          {step === 99 && (
            <div className="text-center py-20 animate-in zoom-in-95">
              <div className="w-24 h-24 bg-green-100 rounded-none flex items-center justify-center mx-auto mb-8 text-green-600 shadow-xl shadow-green-50">
                <SearchCheck className="w-12 h-12" />
              </div>
              <h2 className="text-4xl font-black text-slate-900 uppercase">Intake Successful</h2>
              <div className="mt-10 p-10 border-4 border-slate-50 bg-white shadow-2xl inline-block min-w-[300px]">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Reference Number</p>
                <p className="text-4xl font-black text-slate-900 tracking-tighter">{referenceNumber}</p>
              </div>
              <div className="mt-10 flex flex-col items-center space-y-4">
                <button type="button" className="flex items-center space-x-2 bg-black text-white px-10 py-4 font-bold shadow-2xl hover:scale-105 transition-all">
                  <Download className="w-5 h-5" />
                  <span>Download Intake Summary</span>
                </button>
                <button type="button" onClick={()=>{setStep(0); setWorkflow(null); setFormData({checkType:'Eligibility', provider:'', paSearchTerm:'', eobCategory:''});}} className="text-slate-900 font-black underline uppercase text-xs tracking-widest mt-8">Process Another Intake</button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default IntakeForm;
