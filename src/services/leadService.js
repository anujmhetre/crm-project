import { restService } from './api';
import { customerService } from './customerService';

export const leadService = {
  getAll: () => restService.getAll('leads'),
  getById: (id) => restService.getById('leads', id),
  create: (data) => restService.create('leads', data),
  update: (id, data) => restService.update('leads', id, data),
  delete: (id) => restService.delete('leads', id),

  async convertToCustomer(leadId, customerData) {
    // 1. Get lead details
    const lead = await this.getById(leadId);

    // 2. Create new customer entry
    const newCustomer = await customerService.create({
      fullName: customerData.fullName || lead.fullName,
      email: customerData.email || lead.email,
      phone: customerData.phone || lead.phone,
      company: customerData.company || lead.company,
      city: customerData.city || 'San Francisco',
      address: customerData.address || 'Corporate HQ',
      status: 'Active',
      notes: `Converted from lead (${lead.source || 'Direct'}). ${customerData.notes || ''}`
    });

    // 3. Update lead status to 'Won'
    await this.update(leadId, { ...lead, status: 'Won' });

    // 4. Log Activity
    await restService.create('activities', {
      user: customerData.convertedBy || 'System User',
      action: 'converted lead to customer',
      target: `${newCustomer.fullName} (${newCustomer.company})`,
      timestamp: 'Just now',
      type: 'lead'
    });

    return newCustomer;
  }
};
