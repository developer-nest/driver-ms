/* eslint-disable prettier/prettier */
import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { DriverService } from './driver.service';
import { CreateDriverDto } from './dto/create-driver.dto';
import { UpdateDriverDto } from './dto/update-driver.dto';
import { Driver } from 'src/generated/prisma/client';
import { PaginationDTO } from 'src/common';

@Controller('')
export class DriverController {
  constructor(private readonly driverService: DriverService) {}

  @MessagePattern('createDriver')
  async create(@Payload() createDriverDto: CreateDriverDto): Promise<Driver> {
    return this.driverService.create(createDriverDto);
  }

  @MessagePattern('findAllDriver')
  async findAll(@Payload() paginationDTO: PaginationDTO): Promise<Driver[]> {
    return this.driverService.findAll(paginationDTO);
  }

  @MessagePattern('findOneDriver')
  async findOne(@Payload('id') id: string): Promise<Driver | null> {
    return this.driverService.findOne({ id });
  }

  @MessagePattern('updateDriver')
  async update(@Payload() updateDriverDto: UpdateDriverDto): Promise<Driver> {
    const { id, ...data } = updateDriverDto;
    return this.driverService.update({ id }, data);
  }

  @MessagePattern('removeDriver')
  async remove(@Payload('id') id: string): Promise<Driver> {
    return this.driverService.remove({ id });
  }
}
