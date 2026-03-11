import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Profile } from '../../types/database';
import { useAuth } from '../../contexts/AuthContext';
import { Users, Shield, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { profile } = useAuth();
  const [usersList, setUsersList] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [updateMSG, setUpdateMSG] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setUsersList(data);
    } else {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (userId: string, newRole: 'user' | 'staff' | 'admin') => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ role: newRole })
        .eq('id', userId);

      if (error) throw error;
      
      setUpdateMSG('User role changed successfully.');
      setTimeout(() => setUpdateMSG(null), 3000);
      
      // Update local state to avoid refetching
      setUsersList((prev) => 
        prev.map((u) => u.id === userId ? { ...u, role: newRole } : u)
      );
    } catch (err: any) {
      console.error('Update failed:', err);
      alert('Failed to update role. Are you sure you are an admin?');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
      
      <div className="mb-8 flex justify-between items-center">
         <div>
            <h1 className="text-3xl font-bold text-slate-900 font-serif flex items-center gap-3">
              <Shield className="text-brand-red" /> Admin Dashboard
            </h1>
            <p className="text-slate-500 mt-2">Manage staff and application settings.</p>
         </div>
         <div className="text-sm text-slate-500 bg-slate-100 px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
           Welcome, <strong>{profile?.email}</strong> <br/>
           Role: <span className="text-brand-red font-bold uppercase">{profile?.role}</span>
         </div>
      </div>

      {updateMSG && (
        <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg flex items-center gap-2 border border-green-200 shadow-sm">
           <CheckCircle2 size={18} /> {updateMSG}
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center bg-slate-50">
           <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
             <Users /> User Management
           </h3>
           <button onClick={fetchUsers} className="text-sm text-brand-blue hover:underline">
             Refresh
           </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">User</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Joined</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Role</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {loading ? (
                 <tr>
                   <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                     <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-brand-red mb-2"></div>
                     <p>Loading users...</p>
                   </td>
                 </tr>
              ) : usersList.length === 0 ? (
                 <tr>
                   <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                     No users found.
                   </td>
                 </tr>
              ) : (
                usersList.map((usr) => (
                  <tr key={usr.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900">{usr.email}</div>
                      <div className="text-xs text-slate-400 font-mono">{usr.id.substring(0, 8)}...</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {new Date(usr.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        usr.role === 'admin' ? 'bg-red-100 text-red-800' :
                        usr.role === 'staff' ? 'bg-blue-100 text-blue-800' :
                        'bg-slate-100 text-slate-800'
                      }`}>
                        {usr.role}
                      </span>
                      {usr.id === profile?.id && <span className="ml-2 text-xs text-slate-400">(You)</span>}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                       <select 
                         value={usr.role}
                         disabled={usr.id === profile?.id}
                         onChange={(e) => handleRoleChange(usr.id, e.target.value as any)}
                         className="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-brand-blue focus:border-brand-blue block w-full p-2 disabled:opacity-50"
                       >
                         <option value="user">User</option>
                         <option value="staff">Staff</option>
                         <option value="admin">Admin</option>
                       </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
