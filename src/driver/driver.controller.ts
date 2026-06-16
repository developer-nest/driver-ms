/* eslint-disable prettier/prettier */
import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { DriverService } from './driver.service';
import { Driver } from 'src/generated/prisma/client';
import {
  CreateDriver,
  DriverById,
  Pagination,
  UpdateDriver,
} from './interfaces/driver.interface';

@Controller('')
export class DriverController {
  constructor(private readonly driverService: DriverService) {}

  //@MessagePattern('createDriver')
  @GrpcMethod('DriverService')
  async create(data: CreateDriver): Promise<Driver> {
    return this.driverService.create(data);
  }

  //@MessagePattern('findAllDriver')
  @GrpcMethod('DriverService')
  async findAll(pagination: Pagination): Promise<{
    items: Driver[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    return this.driverService.findAll(pagination);
  }

  //@MessagePattern('findOneDriver')
  @GrpcMethod('DriverService')
  async findOne(data: DriverById): Promise<Driver | null> {
    return this.driverService.findOne({ id: data.id });
  }

  //@MessagePattern('updateDriver')
  @GrpcMethod('DriverService')
  async update(updateDriver: UpdateDriver): Promise<Driver> {
    const { id, ...data } = updateDriver;
    return this.driverService.update({ id }, data);
  }

  //@MessagePattern('removeDriver')
  @GrpcMethod('DriverService')
  async remove(id: DriverById): Promise<Driver> {
    return this.driverService.remove(id);
  }
}
