import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { 
  Settings, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Star, 
  LogOut,
  Save,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  X
} from 'lucide-react';

interface ContactInfo {
  id: string;
  phone: string;
  email: string;
  address: string;
  working_hours: Record<string, string>;
  emergency_services_available: boolean;
}


interface Testimonial {
  id: string;
  name: string;
  location: string;
  service: string;
  rating: number;
  text: string;
  approved: boolean;
}

interface ContactSubmission {
  id: string;
  created_at: string;
  full_name: string;
  email_address: string;
  phone_number: string;
  property_address: string | null;
  service_required: string;
  message: string;
  status: string;
}

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('contact');
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [selectedSubmission, setSelectedSubmission] = useState<ContactSubmission | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    loadContactInfo();
    loadTestimonials();
    loadSubmissions();
  }, []);

  const loadContactInfo = async () => {
    try {
      const { data, error } = await supabase
        .from('contact_info')
        .select('*')
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error loading contact info:', error);
        return;
      }

      if (data) {
        setContactInfo(data);
      }
    } catch (error) {
      console.error('Error loading contact info:', error);
    }
  };


  const loadTestimonials = async () => {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error loading testimonials:', error);
        return;
      }

      setTestimonials(data || []);
    } catch (error) {
      console.error('Error loading testimonials:', error);
    }
  };

  const loadSubmissions = async () => {
    try {
      const { data, error } = await supabase
        .from('contact_form_submissions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error loading submissions:', error);
        return;
      }

      setSubmissions(data || []);
    } catch (error) {
      console.error('Error loading submissions:', error);
    }
  };

  const saveContactInfo = async () => {
    if (!contactInfo) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('contact_info')
        .upsert(contactInfo);

      if (error) {
        setMessage({ type: 'error', text: 'Failed to save contact info' });
      } else {
        setMessage({ type: 'success', text: 'Contact info saved successfully!' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An error occurred while saving' });
    } finally {
      setLoading(false);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };


  const toggleTestimonialApproval = async (id: string, approved: boolean) => {
    try {
      const { error } = await supabase
        .from('testimonials')
        .update({ approved: !approved })
        .eq('id', id);

      if (error) {
        setMessage({ type: 'error', text: 'Failed to update testimonial' });
      } else {
        setMessage({ type: 'success', text: 'Testimonial updated successfully!' });
        loadTestimonials();
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An error occurred' });
    }
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const deleteTestimonial = async (id: string) => {
    if (!confirm('Are you sure you want to delete this testimonial?')) return;

    try {
      const { error } = await supabase
        .from('testimonials')
        .delete()
        .eq('id', id);

      if (error) {
        setMessage({ type: 'error', text: 'Failed to delete testimonial' });
      } else {
        setMessage({ type: 'success', text: 'Testimonial deleted successfully!' });
        loadTestimonials();
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An error occurred' });
    }
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const openEditModal = (testimonial: Testimonial) => {
    setEditingTestimonial({ ...testimonial });
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setEditingTestimonial(null);
    setIsEditModalOpen(false);
  };

  const saveTestimonialEdit = async () => {
    if (!editingTestimonial) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('testimonials')
        .update({
          name: editingTestimonial.name,
          location: editingTestimonial.location,
          service: editingTestimonial.service,
          rating: editingTestimonial.rating,
          text: editingTestimonial.text,
          approved: editingTestimonial.approved
        })
        .eq('id', editingTestimonial.id);

      if (error) {
        setMessage({ type: 'error', text: 'Failed to update testimonial' });
      } else {
        setMessage({ type: 'success', text: 'Testimonial updated successfully!' });
        loadTestimonials();
        closeEditModal();
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An error occurred while updating' });
    } finally {
      setLoading(false);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };
  const updateSubmissionStatus = async (id: string, status: string) => {
    try {
      const { error } = await supabase
        .from('contact_form_submissions')
        .update({ status })
        .eq('id', id);

      if (error) {
        setMessage({ type: 'error', text: 'Failed to update status' });
      } else {
        setMessage({ type: 'success', text: 'Status updated successfully!' });
        loadSubmissions();
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An error occurred' });
    }
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const openSubmissionModal = (submission: ContactSubmission) => {
    setSelectedSubmission(submission);
    setIsSubmissionModalOpen(true);
  };

  const closeSubmissionModal = () => {
    setSelectedSubmission(null);
    setIsSubmissionModalOpen(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  const tabs = [
    { id: 'contact', label: 'Contact Info', icon: <Phone className="w-4 h-4" /> },
    { id: 'testimonials', label: 'Testimonials', icon: <Star className="w-4 h-4" /> },
    { id: 'leads', label: 'Leads', icon: <Mail className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <img
                src="/Untitled_design__2___1_-removebg-preview.png"
                alt="GSJ Plumbing & Heating Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-800">GSJ Admin Dashboard</h1>
                <p className="text-sm text-gray-600">Welcome, GSJ Admin 👋</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Message Banner */}
      {message.text && (
        <div className={`px-4 py-3 ${message.type === 'success' ? 'bg-green-50 text-green-800 border-green-200' : 'bg-red-50 text-red-800 border-red-200'} border-b`}>
          <div className="max-w-7xl mx-auto">
            {message.text}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-custom-blue-300 text-custom-blue-300'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'contact' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h2>
            
            {contactInfo && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={contactInfo.phone}
                      onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-custom-blue-300"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={contactInfo.email}
                      onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-custom-blue-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Address
                  </label>
                  <input
                    type="text"
                    value={contactInfo.address}
                    onChange={(e) => setContactInfo({ ...contactInfo, address: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-custom-blue-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Working Hours
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(contactInfo.working_hours).map(([day, hours]) => (
                      <div key={day} className="flex items-center space-x-2">
                        <span className="w-20 text-sm font-medium capitalize">{day}:</span>
                        <input
                          type="text"
                          value={hours}
                          onChange={(e) => setContactInfo({
                            ...contactInfo,
                            working_hours: { ...contactInfo.working_hours, [day]: e.target.value }
                          })}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-custom-blue-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="emergency"
                    checked={contactInfo.emergency_services_available}
                    onChange={(e) => setContactInfo({ ...contactInfo, emergency_services_available: e.target.checked })}
                    className="h-4 w-4 text-custom-blue-300 focus:ring-custom-blue-300 border-gray-300 rounded"
                  />
                  <label htmlFor="emergency" className="ml-2 block text-sm text-gray-900">
                    Emergency Services Available (24/7)
                  </label>
                </div>

                <button
                  onClick={saveContactInfo}
                  disabled={loading}
                  className="bg-custom-blue-300 hover:bg-custom-blue-400 disabled:bg-gray-400 text-[#1c2c44] px-6 py-2 rounded-lg font-semibold transition-colors flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{loading ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            )}
          </div>
        )}


        {activeTab === 'testimonials' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Testimonials Manager</h2>
            
            <div className="space-y-4">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-800">{testimonial.name}</h3>
                      <p className="text-sm text-gray-600">{testimonial.location} • {testimonial.service}</p>
                      <div className="flex items-center mt-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => openEditModal(testimonial)}
                        className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200"
                        title="Edit testimonial"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleTestimonialApproval(testimonial.id, testimonial.approved)}
                        className={`p-2 rounded-lg ${testimonial.approved ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}
                        title={testimonial.approved ? 'Hide from public' : 'Show to public'}
                      >
                        {testimonial.approved ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => deleteTestimonial(testimonial.id)}
                        className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200"
                        title="Delete testimonial"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.text}"</p>
                  <div className="mt-2">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                      testimonial.approved ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {testimonial.approved ? 'Public' : 'Hidden'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'leads' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Lead Management</h2>
            
            {/* Website Statistics */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Website Statistics</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800">Total Leads</h4>
                  <p className="text-2xl font-bold text-blue-600">{submissions.length}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800">Active Testimonials</h4>
                  <p className="text-2xl font-bold text-green-600">
                    {testimonials.filter(t => t.approved).length}
                  </p>
                </div>
                <div className="bg-custom-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold text-custom-blue-800">New Leads</h4>
                  <p className="text-2xl font-bold text-custom-blue-300">
                    {submissions.filter(s => s.status === 'new').length}
                  </p>
                </div>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-800 mb-4">All Submissions</h3>
            {/* Website Statistics */}
            <div className="space-y-4">
              {submissions.map((submission) => (
                <div key={submission.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-800">{submission.full_name}</h3>
                      <p className="text-sm text-gray-600">{submission.email_address} • {submission.phone_number}</p>
                      <p className="text-sm text-custom-blue-300">{submission.service_required}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <select
                        value={submission.status}
                        onChange={(e) => updateSubmissionStatus(submission.id, e.target.value)}
                        className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-custom-blue-300"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="quoted">Quoted</option>
                        <option value="completed">Completed</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-2">{submission.message}</p>
                  <p className="text-xs text-gray-500">
                    Submitted: {new Date(submission.created_at).toLocaleDateString()} at {new Date(submission.created_at).toLocaleTimeString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Settings</h2>
            
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Account Settings</h3>
                <p className="text-gray-600 mb-4">
                  To change your password or update account settings, please contact your web developer.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Edit Testimonial Modal */}
      {isEditModalOpen && editingTestimonial && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Edit Testimonial</h3>
                <button
                  onClick={closeEditModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Customer Name
                    </label>
                    <input
                      type="text"
                      value={editingTestimonial.name}
                      onChange={(e) => setEditingTestimonial({
                        ...editingTestimonial,
                        name: e.target.value
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-custom-blue-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={editingTestimonial.location}
                      onChange={(e) => setEditingTestimonial({
                        ...editingTestimonial,
                        location: e.target.value
                      })}
                      placeholder="e.g., Camden, London"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-custom-blue-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Service
                    </label>
                    <select
                      value={editingTestimonial.service}
                      onChange={(e) => setEditingTestimonial({
                        ...editingTestimonial,
                        service: e.target.value
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-custom-blue-300"
                    >
                      <option value="Boiler Installation & Repair">Boiler Installation & Repair</option>
                      <option value="Emergency Plumbing">Emergency Plumbing</option>
                      <option value="Commercial Gas Engineering">Commercial Gas Engineering</option>
                      <option value="Heating & Radiators">Heating & Radiators</option>
                      <option value="Bathroom Installation">Bathroom Installation</option>
                      <option value="Gas Safety Certificates">Gas Safety Certificates</option>
                      <option value="General Plumbing">General Plumbing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rating
                    </label>
                    <select
                      value={editingTestimonial.rating}
                      onChange={(e) => setEditingTestimonial({
                        ...editingTestimonial,
                        rating: parseInt(e.target.value)
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-custom-blue-300"
                    >
                      <option value={5}>5 Stars</option>
                      <option value={4}>4 Stars</option>
                      <option value={3}>3 Stars</option>
                      <option value={2}>2 Stars</option>
                      <option value={1}>1 Star</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Testimonial Text
                  </label>
                  <textarea
                    value={editingTestimonial.text}
                    onChange={(e) => setEditingTestimonial({
                      ...editingTestimonial,
                      text: e.target.value
                    })}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-custom-blue-300"
                    placeholder="Customer's testimonial text..."
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="approved"
                    checked={editingTestimonial.approved}
                    onChange={(e) => setEditingTestimonial({
                      ...editingTestimonial,
                      approved: e.target.checked
                    })}
                    className="h-4 w-4 text-custom-blue-300 focus:ring-custom-blue-300 border-gray-300 rounded"
                  />
                  <label htmlFor="approved" className="ml-2 block text-sm text-gray-900">
                    Show on public website
                  </label>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
                <button
                  onClick={closeEditModal}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={saveTestimonialEdit}
                  disabled={loading}
                  className="bg-custom-blue-300 hover:bg-custom-blue-400 disabled:bg-gray-400 text-[#1c2c44] px-6 py-2 rounded-lg font-semibold transition-colors flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{loading ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Submission Detail Modal */}
      {isSubmissionModalOpen && selectedSubmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">
                  {selectedSubmission.request_type === 'quote' ? 'Quote Request Details' : 'Message Details'}
                </h3>
                <button
                  onClick={closeSubmissionModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <p className="text-gray-900 bg-gray-50 p-2 rounded">{selectedSubmission.full_name}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <p className="text-gray-900 bg-gray-50 p-2 rounded">{selectedSubmission.email_address}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <p className="text-gray-900 bg-gray-50 p-2 rounded">{selectedSubmission.phone_number}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Service Required
                    </label>
                    <p className="text-gray-900 bg-gray-50 p-2 rounded">{selectedSubmission.service_required}</p>
                  </div>
                </div>

                {selectedSubmission.property_address && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Property Address
                    </label>
                    <p className="text-gray-900 bg-gray-50 p-2 rounded">{selectedSubmission.property_address}</p>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <p className="text-gray-900 bg-gray-50 p-3 rounded whitespace-pre-wrap">{selectedSubmission.message}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      value={selectedSubmission.status}
                      onChange={(e) => {
                        updateSubmissionStatus(selectedSubmission.id, e.target.value);
                        setSelectedSubmission({...selectedSubmission, status: e.target.value});
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-custom-blue-300"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="quoted">Quoted</option>
                      <option value="completed">Completed</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Submitted
                  </label>
                  <p className="text-gray-900 bg-gray-50 p-2 rounded">
                    {new Date(selectedSubmission.created_at).toLocaleDateString()} at {new Date(selectedSubmission.created_at).toLocaleTimeString()}
                  </p>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
                <button
                  onClick={closeSubmissionModal}
                  className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors"
                >
                  Close
                </button>
                <a
                  href={`mailto:${selectedSubmission.email_address}`}
                  className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
                >
                  Send Email
                </a>
                <a
                  href={`tel:${selectedSubmission.phone_number}`}
                  className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
                >
                  Call Customer
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;