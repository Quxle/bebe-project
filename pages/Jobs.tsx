import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Briefcase, Clock, IndianRupee, X, Upload, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';
import SEO from '../components/SEO';

const Jobs: React.FC = () => {
  const { jobs, services, applyForJob, currentUser, seekerProfiles } = useApp();
  const navigate = useNavigate();
  
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  
  // Application Form State
  const [appName, setAppName] = useState('');
  const [appEmail, setAppEmail] = useState('');
  const [appPhone, setAppPhone] = useState('');
  const [appCover, setAppCover] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [existingResumeUrl, setExistingResumeUrl] = useState<string | null>(null);

  const openApplyModal = (jobId: string) => {
    if (!currentUser) {
        navigate('/login');
        return;
    }
    setSelectedJobId(jobId);
    
    // Check for existing profile
    const profile = seekerProfiles.find(p => p.userId === currentUser.id);

    setAppName(profile?.fullName || currentUser.name || '');
    setAppEmail(profile?.email || currentUser.email || '');
    setAppPhone(profile?.phone || '');
    setAppCover(''); // Reset cover letter
    setResumeFile(null);
    setExistingResumeUrl(profile?.resume || null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          setResumeFile(e.target.files[0]);
      }
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
      e.preventDefault();
      if (!selectedJobId) return;
      
      let finalResumeUrl = existingResumeUrl || '';

      if (resumeFile) {
          finalResumeUrl = URL.createObjectURL(resumeFile);
      }

      if (!finalResumeUrl) {
          alert("Please upload your resume or ensure your profile has one.");
          return;
      }

      applyForJob(selectedJobId, {
          name: appName,
          email: appEmail,
          phone: appPhone,
          coverLetter: appCover,
          resume: finalResumeUrl
      });

      alert("Application submitted successfully!");
      setSelectedJobId(null);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 relative">
      <SEO 
        title="Jobs & Vacancies"
        description="Find latest job openings in your city. Apply for full-time, part-time, and contract jobs with trusted local employers."
        keywords="jobs near me, vacancies, employment, local jobs, part time jobs"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-gray-900">Current Job Openings</h1>
            <p className="mt-2 text-gray-600">Find your next career opportunity with top local businesses.</p>
        </div>

        <div className="space-y-4">
            {jobs.length > 0 ? jobs.map(job => {
                const service = services.find(s => s.id === job.serviceId);
                return (
                    <div key={job.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-6 border border-gray-200">
                        <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
                            <div className="flex-1">
                                <h2 className="text-xl font-bold text-indigo-600">{job.title}</h2>
                                <h3 className="font-medium text-gray-900 mt-1">{service?.businessName}</h3>
                                
                                <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <MapPin className="h-4 w-4" /> {service?.city}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Clock className="h-4 w-4" /> {job.type}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <IndianRupee className="h-4 w-4" /> {job.salaryRange}
                                    </div>
                                </div>

                                <p className="mt-4 text-gray-600 text-sm">
                                    {job.description}
                                </p>
                            </div>
                            
                            <div className="flex-shrink-0">
                                <button 
                                    onClick={() => openApplyModal(job.id)}
                                    className="w-full md:w-auto bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition shadow-sm"
                                >
                                    Apply Now
                                </button>
                                <p className="text-xs text-center text-gray-400 mt-2">Posted on {job.postedAt}</p>
                            </div>
                        </div>
                    </div>
                )
            }) : (
                <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                    <Briefcase className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No job vacancies posted at the moment.</p>
                </div>
            )}
        </div>
      </div>

      {/* Apply Modal */}
      {selectedJobId && (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setSelectedJobId(null)}></div>
                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
                    <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">Apply for Job</h3>
                            <button onClick={() => setSelectedJobId(null)} className="text-gray-400 hover:text-gray-500">
                                <X className="h-6 w-6" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmitApplication} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input required type="text" value={appName} onChange={e => setAppName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Email</label>
                                    <input required type="email" value={appEmail} onChange={e => setAppEmail(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                                    <input required type="tel" value={appPhone} onChange={e => setAppPhone(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Cover Letter / Details</label>
                                <textarea placeholder="Why are you a good fit?" value={appCover} onChange={e => setAppCover(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" rows={3}></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Upload Resume (PDF/Word)</label>
                                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:bg-gray-50 transition cursor-pointer relative">
                                    <div className="space-y-1 text-center">
                                        <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                        <div className="flex text-sm text-gray-600 justify-center">
                                            <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none">
                                                <span>Upload a file</span>
                                                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf,.doc,.docx" />
                                            </label>
                                        </div>
                                        <p className="text-xs text-gray-500">PDF, DOC up to 10MB</p>
                                    </div>
                                    {resumeFile && (
                                        <div className="absolute inset-0 bg-indigo-50 flex items-center justify-center flex-col">
                                            <FileText className="h-8 w-8 text-indigo-600 mb-2"/>
                                            <span className="text-indigo-900 font-medium text-sm">{resumeFile.name}</span>
                                            <span className="text-indigo-500 text-xs mt-1">Click to change</span>
                                        </div>
                                    )}
                                </div>
                                {existingResumeUrl && !resumeFile && (
                                    <div className="mt-2 flex items-center justify-between bg-green-50 p-2 rounded border border-green-200">
                                        <span className="text-sm text-green-700 flex items-center gap-1">
                                            <FileText className="h-4 w-4"/> Using profile resume
                                        </span>
                                        <a href={existingResumeUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-green-700 underline">View</a>
                                    </div>
                                )}
                            </div>
                            <div className="mt-5 sm:mt-6">
                                <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none sm:text-sm">
                                    Submit Application
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Jobs;