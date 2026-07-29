class PartnerModel {
  constructor(data = {}) {
    this.id = data.id || `partner_${Date.now()}`;
    this.name = data.name || '';
    this.email = data.email || '';
    this.phone = data.phone || '';
    this.officeAddress = data.officeAddress || '';
    this.city = data.city || 'San Francisco';
    this.state = data.state || 'CA';
    this.country = data.country || 'USA';
    this.postalCode = data.postalCode || '94105';
    this.taxId = data.taxId || '';
    this.entityType = data.entityType || 'Corporation';
    this.signerName = data.signerName || '';
    this.signerTitle = data.signerTitle || 'Managing Director';
    this.createdAt = data.createdAt || new Date().toISOString();
    this.status = data.status || 'DRAFT';
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      officeAddress: this.officeAddress,
      city: this.city,
      state: this.state,
      country: this.country,
      postalCode: this.postalCode,
      taxId: this.taxId,
      entityType: this.entityType,
      signerName: this.signerName,
      signerTitle: this.signerTitle,
      createdAt: this.createdAt,
      status: this.status,
    };
  }
}

module.exports = PartnerModel;
