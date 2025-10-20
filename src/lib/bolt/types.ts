export type BoltFeatureFlag = 
  | 'errorHandling'
  | 'performance'
  | 'testing'
  | 'seo'
  | 'documentation';

export type BoltConfig = {
  version: string;
  environment: string;
  features: Record<BoltFeatureFlag, boolean>;
};

export type BoltError = {
  code: string;
  message: string;
  details?: Record<string, any>;
};