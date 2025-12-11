import React, { useState } from 'react';
import { Reorder, AnimatePresence, motion } from 'framer-motion';
import { LinkItem } from '../types';
import { AVAILABLE_ICONS } from '../constants';
import { GripVertical, Trash2, Edit2, Plus, X, Check, Eye, EyeOff } from 'lucide-react';
import { useSound } from '../hooks/useSound';

interface AdminPanelProps {
  links: LinkItem[];
  setLinks: (links: LinkItem[]) => void;
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ links, setLinks, onClose }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<LinkItem>>({});
  const [isAdding, setIsAdding] = useState(false);
  const { playClick, playSuccess, playDelete, playHover, playToggle } = useSound();

  const handleEdit = (link: LinkItem) => {
    playClick();
    setEditingId(link.id);
    setFormData(link);
    setIsAdding(false);
  };

  const handleAddNew = () => {
    playClick();
    setIsAdding(true);
    setEditingId('new');
    setFormData({
      title: '',
      url: '',
      icon: 'sparkles',
      visible: true
    });
  };

  const handleSave = () => {
    if (!formData.title || !formData.url) return;
    playSuccess();

    if (isAdding) {
      const newLink: LinkItem = {
        id: Date.now().toString(),
        title: formData.title,
        url: formData.url,
        icon: formData.icon || 'sparkles',
        visible: formData.visible ?? true,
      };
      setLinks([newLink, ...links]);
    } else {
      setLinks(links.map(l => (l.id === editingId ? { ...l, ...formData } as LinkItem : l)));
    }
    setEditingId(null);
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this link?')) {
      playDelete();
      setLinks(links.filter(l => l.id !== id));
    }
  };

  const toggleVisibility = (id: string) => {
    const link = links.find(l => l.id === id);
    if (link) playToggle(!link.visible);
    setLinks(links.map(l => l.id === id ? { ...l, visible: !l.visible } : l));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-full max-w-2xl bg-[#0F0F16] border border-white/10 rounded-2xl shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <div>
            <h2 className="text-2xl font-display font-bold text-white">Hub Control</h2>
            <p className="text-pintar-gray text-sm">Manage your links and visibility</p>
          </div>
          <button 
            onClick={() => { playClick(); onClose(); }} 
            onMouseEnter={playHover}
            className="p-2 hover:bg-white/5 rounded-full text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          
          {/* Editor Form */}
          <AnimatePresence>
            {editingId && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mb-8 bg-[#16161F] p-4 rounded-xl border border-pintar-neon/20 overflow-hidden"
              >
                <div className="grid gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-pintar-gray uppercase mb-1">Title</label>
                    <input 
                      type="text" 
                      value={formData.title || ''} 
                      onChange={e => setFormData({...formData, title: e.target.value})}
                      className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:border-pintar-neon outline-none"
                      placeholder="e.g. My Portfolio"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-pintar-gray uppercase mb-1">URL</label>
                    <input 
                      type="text" 
                      value={formData.url || ''} 
                      onChange={e => setFormData({...formData, url: e.target.value})}
                      className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:border-pintar-neon outline-none"
                      placeholder="https://..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-pintar-gray uppercase mb-1">Icon</label>
                    <div className="flex flex-wrap gap-2">
                      {AVAILABLE_ICONS.map(icon => (
                        <button
                          key={icon}
                          onClick={() => { playClick(); setFormData({...formData, icon}); }}
                          className={`px-3 py-1 rounded-full text-xs border ${formData.icon === icon ? 'bg-pintar-neon text-black border-pintar-neon' : 'bg-transparent text-pintar-gray border-white/10 hover:border-white/30'}`}
                        >
                          {icon}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 mt-2">
                    <button onClick={handleSave} className="flex-1 bg-pintar-neon text-black font-semibold py-2 rounded-lg hover:bg-pintar-neon/90 transition">
                      {isAdding ? 'Add Link' : 'Save Changes'}
                    </button>
                    <button onClick={() => { playClick(); setEditingId(null); setIsAdding(false); }} className="px-4 py-2 border border-white/10 text-white rounded-lg hover:bg-white/5 transition">
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Add Button */}
          {!editingId && (
            <button 
              onClick={handleAddNew}
              onMouseEnter={playHover}
              className="w-full py-3 mb-6 border-2 border-dashed border-white/10 rounded-xl text-pintar-gray hover:text-pintar-neon hover:border-pintar-neon/50 transition flex items-center justify-center gap-2"
            >
              <Plus size={18} /> Add New Link
            </button>
          )}

          {/* Drag & Drop List */}
          <Reorder.Group axis="y" values={links} onReorder={setLinks} className="space-y-3">
            {links.map((link) => (
              <Reorder.Item 
                key={link.id} 
                value={link}
                className="bg-[#16161F] p-3 rounded-xl border border-white/5 flex items-center justify-between group"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="cursor-grab active:cursor-grabbing text-pintar-gray hover:text-white" onMouseEnter={playHover}>
                    <GripVertical size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-medium ${!link.visible ? 'text-pintar-gray line-through' : 'text-white'}`}>{link.title}</h4>
                    <p className="text-xs text-pintar-gray truncate max-w-[200px]">{link.url}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => toggleVisibility(link.id)}
                    className={`p-2 rounded-lg transition-colors ${link.visible ? 'text-pintar-neon bg-pintar-neon/10' : 'text-gray-500 bg-white/5'}`}
                  >
                    {link.visible ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                  <button 
                    onClick={() => handleEdit(link)}
                    className="p-2 text-pintar-gray hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button 
                    onClick={() => handleDelete(link.id)}
                    className="p-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </div>
      </motion.div>
    </div>
  );
};
