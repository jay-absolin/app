import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { LogOut, Plus, Edit, Trash2, Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    outlet: 'cafe-plus',
    menu_type: 'food-menu',
    category: '',
    subcategory: '',
    name: '',
    description: '',
    prices_in_inr: [''],
    veg: 'veg',
    image_url: '',
    tags: [],
  });

  useEffect(() => {
    checkAuth();
    fetchMenuItems();
  }, []);

  useEffect(() => {
    filterItems();
  }, [menuItems, searchQuery]);

  const checkAuth = () => {
    const token = localStorage.getItem('admin-token');
    if (!token) {
      toast.error('Please login first');
      navigate('/admin/login');
    }
  };

  const fetchMenuItems = async () => {
    try {
      const token = localStorage.getItem('admin-token');
      const response = await axios.get(`${API}/menu/items`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMenuItems(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching menu items:', error);
      if (error.response?.status === 401) {
        localStorage.removeItem('admin-token');
        navigate('/admin/login');
      }
      setLoading(false);
    }
  };

  const filterItems = () => {
    if (!searchQuery) {
      setFilteredItems(menuItems);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = menuItems.filter(item =>
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.outlet.toLowerCase().includes(query)
    );
    setFilteredItems(filtered);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin-token');
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setFormData({
      outlet: 'cafe-plus',
      menu_type: 'food-menu',
      category: '',
      subcategory: '',
      name: '',
      description: '',
      prices_in_inr: [''],
      veg: 'veg',
      image_url: '',
      tags: [],
    });
    setShowDialog(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      outlet: item.outlet,
      menu_type: item.menu_type,
      category: item.category,
      subcategory: item.subcategory || '',
      name: item.name,
      description: item.description,
      prices_in_inr: item.prices_in_inr.map(String),
      veg: item.veg,
      image_url: item.image_url || '',
      tags: item.tags || [],
    });
    setShowDialog(true);
  };

  const handleDelete = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      const token = localStorage.getItem('admin-token');
      await axios.delete(`${API}/menu/items/${itemId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success('Item deleted successfully');
      fetchMenuItems();
    } catch (error) {
      console.error('Error deleting item:', error);
      toast.error('Failed to delete item');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const submitData = {
      ...formData,
      prices_in_inr: formData.prices_in_inr.map(p => parseInt(p)).filter(p => !isNaN(p)),
    };

    try {
      const token = localStorage.getItem('admin-token');
      if (editingItem) {
        await axios.put(`${API}/menu/items/${editingItem.id}`, submitData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success('Item updated successfully');
      } else {
        await axios.post(`${API}/menu/items`, submitData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success('Item added successfully');
      }
      setShowDialog(false);
      fetchMenuItems();
    } catch (error) {
      console.error('Error saving item:', error);
      toast.error('Failed to save item');
    }
  };

  const updatePrice = (index, value) => {
    const newPrices = [...formData.prices_in_inr];
    newPrices[index] = value;
    setFormData({ ...formData, prices_in_inr: newPrices });
  };

  const addPrice = () => {
    setFormData({ ...formData, prices_in_inr: [...formData.prices_in_inr, ''] });
  };

  const removePrice = (index) => {
    const newPrices = formData.prices_in_inr.filter((_, i) => i !== index);
    setFormData({ ...formData, prices_in_inr: newPrices });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: 'var(--burgundy)' }}></div>
          <p style={{ color: 'var(--charcoal)' }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="glass-burgundy border-b" style={{ borderColor: 'rgba(224, 178, 59, 0.2)' }}>
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl" style={{ color: 'var(--burgundy)' }} data-testid="dashboard-title">Admin Dashboard</h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 btn-secondary"
              data-testid="logout-button"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2" size={20} style={{ color: 'var(--charcoal)' }} />
              <Input
                type="text"
                placeholder="Search items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full glass"
                data-testid="search-input"
              />
            </div>
            <button
              onClick={handleAddNew}
              className="btn-gold flex items-center gap-2"
              data-testid="add-item-button"
            >
              <Plus size={20} />
              Add New Item
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-4 text-sm" style={{ color: 'var(--charcoal)' }}>
          Showing {filteredItems.length} of {menuItems.length} items
        </div>

        <div className="grid gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="glass rounded-2xl p-6 hover:shadow-xl"
              data-testid={`menu-item-${item.id}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold" style={{ color: 'var(--burgundy)' }}>{item.name}</h3>
                    <span className="text-xs px-3 py-1 rounded-full" style={{ 
                      backgroundColor: item.outlet === 'cafe-plus' ? 'var(--burgundy-light)' : 'var(--charcoal)',
                      color: item.outlet === 'cafe-plus' ? 'var(--burgundy)' : 'var(--gold)'
                    }}>
                      {item.outlet === 'cafe-plus' ? 'Café Plus' : 'Plus One'}
                    </span>
                    {item.veg === 'veg' && (
                      <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">Veg</span>
                    )}
                    {item.veg === 'non-veg' && (
                      <span className="text-xs px-2 py-1 rounded bg-red-100 text-red-700">Non-Veg</span>
                    )}
                  </div>
                  <p className="text-sm mb-2" style={{ color: 'var(--charcoal)', opacity: 0.8 }}>
                    {item.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="font-semibold" style={{ color: 'var(--gold)' }}>
                      ₹{item.prices_in_inr.join(' / ₹')}
                    </span>
                    <span style={{ color: 'var(--charcoal)', opacity: 0.6 }}>•</span>
                    <span style={{ color: 'var(--charcoal)', opacity: 0.6 }}>
                      {item.category.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="p-2 rounded-lg hover:bg-blue-50 text-blue-600"
                    data-testid={`edit-button-${item.id}`}
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-lg hover:bg-red-50 text-red-600"
                    data-testid={`delete-button-${item.id}`}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl" style={{ color: 'var(--charcoal)' }}>No items found</p>
          </div>
        )}
      </main>

      {/* Add/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Outlet</label>
                <Select value={formData.outlet} onValueChange={(value) => setFormData({ ...formData, outlet: value })}>
                  <SelectTrigger data-testid="outlet-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cafe-plus">Café Plus</SelectItem>
                    <SelectItem value="plus-one">Plus One</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Veg/Non-Veg</label>
                <Select value={formData.veg} onValueChange={(value) => setFormData({ ...formData, veg: value })}>
                  <SelectTrigger data-testid="veg-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="veg">Veg</SelectItem>
                    <SelectItem value="non-veg">Non-Veg</SelectItem>
                    <SelectItem value="both">Both</SelectItem>
                    <SelectItem value="">None</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Item Name *</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                placeholder="e.g. Butter Chicken"
                data-testid="name-input"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description *</label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                placeholder="Describe the dish..."
                rows={3}
                data-testid="description-input"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Category *</label>
                <Input
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                  placeholder="e.g. mains, beverages"
                  data-testid="category-input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Subcategory</label>
                <Input
                  value={formData.subcategory}
                  onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                  placeholder="Optional"
                  data-testid="subcategory-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Prices (INR) *</label>
              {formData.prices_in_inr.map((price, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <Input
                    type="number"
                    value={price}
                    onChange={(e) => updatePrice(index, e.target.value)}
                    required
                    placeholder="e.g. 350"
                    data-testid={`price-input-${index}`}
                  />
                  {formData.prices_in_inr.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePrice(index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addPrice}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                + Add another price
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Image URL (Optional)</label>
              <Input
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                placeholder="https://..."
                data-testid="image-url-input"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button type="button" onClick={() => setShowDialog(false)} className="btn-secondary flex-1">
                Cancel
              </button>
              <button type="submit" className="btn-primary flex-1" data-testid="submit-button">
                {editingItem ? 'Update Item' : 'Add Item'}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;