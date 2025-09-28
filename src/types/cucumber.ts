import { Browser, BrowserContext, Page } from '@playwright/test';

export interface CustomWorld {
  browser: Browser;
  context: BrowserContext;
  page: Page;
  config: any;
  testData: any;
  scenario?: any;
  log: (message: string) => void;
}

export interface TestData {
  user: {
    username: string;
    password: string;
    email: string;
  };
  product: {
    name: string;
    price: string;
    description: string;
  };
}

export interface PageElements {
  [key: string]: string;
}
