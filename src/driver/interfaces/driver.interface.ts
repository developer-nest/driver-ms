/* eslint-disable prettier/prettier */
//import { StatusDriver } from '../enum/status.enum';

import { StatusDriver } from 'src/generated/prisma/enums';

export interface DriverById {
  id: string;
}

export interface Driver {
  id: string;
  fullName: string;
  address: string;
  idCard: string;
  dateIn: string;
  dateEnd: string;
  isActive: boolean;
  status: StatusDriver;
}

export interface DriverList {
  items: Driver[];
}

export interface CreateDriver {
  fullName: string;
  address: string;
  idCard: string;
  dateIn: string;
  dateEnd: string;
  isActive: boolean;
  status: StatusDriver;
}

export interface UpdateDriver extends CreateDriver {
  id: string;
}

export interface Pagination {
  limit: number;
  page: number;
}
