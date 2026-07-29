const { z } = require('zod');

const PartnerInputSchema = z.object({
  name: z.string().min(2, 'Partner name must be at least 2 characters'),
  email: z.string().email('Invalid email address format'),
  phone: z.string().min(5, 'Phone number must be at least 5 digits'),
  officeAddress: z.string().min(5, 'Office address is required'),
  city: z.string().optional().default('San Francisco'),
  state: z.string().optional().default('CA'),
  country: z.string().optional().default('USA'),
  postalCode: z.string().optional().default('94105'),
  taxId: z.string().min(3, 'Tax ID is required'),
  entityType: z.string().optional().default('Corporation'),
  signerName: z.string().min(2, 'Signer name is required'),
  signerTitle: z.string().optional().default('Managing Director'),
});

function validatePartnerDetails(data) {
  return PartnerInputSchema.safeParse(data);
}

module.exports = {
  PartnerInputSchema,
  validatePartnerDetails,
};
