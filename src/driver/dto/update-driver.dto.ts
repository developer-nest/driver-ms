/* eslint-disable prettier/prettier */
import { PartialType } from '@nestjs/mapped-types';
import { CreateDriverDto } from './create-driver.dto';
import { IsNotEmpty, IsUUID } from 'class-validator';

export class UpdateDriverDto extends PartialType(CreateDriverDto) {
  @IsNotEmpty({ message: 'El ID del vehículo es obligatorio' })
  @IsUUID()
  id: string;
}
