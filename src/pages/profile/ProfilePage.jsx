import React, { useState, useEffect } from 'react';
import { mockDb } from '../../api/mockDb';
import { useToast } from '../../context/ToastContext';
import { Save, Building, Share2, Upload, ExternalLink } from 'lucide-react';

const ProfilePage = () => {
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [industry, setIndustry] = useState('');
  const [website, setWebsite] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [logo, setLogo] = useState('');
  const [companyCode, setCompanyCode] = useState('');

  useEffect(() => {
    const data = mockDb.getProfile();
    if (data) {
      setName(data.name);
      setIndustry(data.industry);
      setWebsite(data.website);
      setLocation(data.location);
      setDescription(data.description || '');
      setLogo(data.logo);
      setCompanyCode(data.companyCode);
    }
  }, []);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(companyCode);
    toast.success('Company code copied to clipboard!');
  };

  const handleLogoSimulate = () => {
    // List of premium abstract illustrations to cycle through for mock upload
    const presets = [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1618005198143-e528346d9a59?w=150&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=150&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=60'
    ];

    const currentIdx = presets.indexOf(logo);
    const nextIdx = (currentIdx + 1) % presets.length;
    setLogo(presets[nextIdx]);
    toast.success('Simulated profile logo change!');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!name || !industry || !website || !location) {
      toast.warning('Please fill in all required fields.');
      return;
    }

    const updatedProfile = {
      name,
      industry,
      website,
      location,
      description,
      logo,
      companyCode
    };

    mockDb.saveProfile(updatedProfile);
    toast.success('Company profile updated successfully!');
  };

  return (
    <div className="space-y-6 text-left animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-800">Company Profile</h2>
        <p className="text-xs text-slate-500">Configure public business identity and access code settings for your organization</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Logo upload + Company Code (1/3 width) */}
        <div className="space-y-6 lg:col-span-1">
          {/* Logo Card */}
          <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 text-center space-y-4 flex flex-col justify-center">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block text-left">Company Logo</span>
            <div className="relative w-28 h-28 rounded-2xl bg-slate-50 border border-slate-200 mx-auto overflow-hidden shadow-inner p-2 flex items-center justify-center">
              {logo ? (
                <img src={logo} alt="Company Logo" className="w-full h-full object-contain rounded-xl" />
              ) : (
                <Building className="w-12 h-12 text-slate-350" />
              )}
            </div>
            <button
              type="button"
              onClick={handleLogoSimulate}
              className="px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 mx-auto"
            >
              <Upload className="w-4 h-4" />
              Upload Logo
            </button>
          </div>

          {/* Company Code Card */}
          <div className="bg-slate-900 border border-slate-800 text-slate-100 p-6 rounded-2xl space-y-3">
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">System Company Code</span>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-2xl font-black font-mono tracking-wider text-white select-all">{companyCode}</span>
              <button
                type="button"
                onClick={handleCopyCode}
                title="Copy Code"
                className="p-1.5 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white rounded-lg transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[10px] text-slate-450 leading-relaxed">
              This code is read-only and automatically generated. Share this with employees so they can associate their mobile accounts with your portal.
            </p>
          </div>
        </div>

        {/* Right column: Form details (2/3 width) */}
        <div className="bg-white border border-slate-200/60 shadow-sm rounded-2xl p-6 lg:col-span-2 space-y-6">
          <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">Business Details</h3>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Company Name */}
              <div className="space-y-1.5 col-span-1 md:col-span-2">
                <label className="text-xs font-semibold text-slate-700">Company Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-semibold"
                  required
                />
              </div>

              {/* Industry */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Industry Sector</label>
                <input
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
              </div>

              {/* Location */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Corporate Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
              </div>

              {/* Website */}
              <div className="space-y-1.5 col-span-1 md:col-span-2">
                <label className="text-xs font-semibold text-slate-700">Website URL</label>
                <div className="relative">
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all font-mono"
                    required
                  />
                  {website && (
                    <a
                      href={website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Company Description</label>
              <textarea
                rows="4"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Briefly describe what your organization does..."
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-850 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white resize-y leading-relaxed"
              />
            </div>

            {/* Submit */}
            <div className="flex justify-end pt-3 border-t border-slate-100">
              <button
                type="submit"
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/10 flex items-center gap-1.5 transition-colors"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
