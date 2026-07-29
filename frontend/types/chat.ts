export interface MessageType {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  automationResult?: AutomationResultType | null;
  partnerData?: PartnerDataType | null;
}

export interface PartnerDataType {
  name?: string;
  email?: string;
  phone?: string;
  officeAddress?: string;
  taxId?: string;
  signerName?: string;
  entityType?: string;
}

export interface AutomationResultType {
  executionId: string;
  success: boolean;
  partnerName: string;
  stepsCompleted: string[];
  totalSteps: number;
  screenshots: string[];
  errors: string[];
  message: string;
}

export interface ChatResponse {
  success: boolean;
  reply: string;
  triggerAutomation: boolean;
  partnerData?: PartnerDataType | null;
  automationResult?: AutomationResultType | null;
}
