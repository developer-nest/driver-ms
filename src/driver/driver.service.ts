/* eslint-disable prettier/prettier */
import { HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { Driver, Prisma } from 'src/generated/prisma/client';
import { PaginationDTO } from 'src/common';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class DriverService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.DriverCreateInput): Promise<Driver> {
    try {
      return this.prisma.driver.create({
        data,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new RpcException({
            message: `Driver with id ${data.idCard} is a unique constraint violation, a new user cannot be created with this id`,
            statusCode: HttpStatus.CONFLICT,
          });
        }
      }
      throw new RpcException('Error interno al crear el conductor');
    }
  }
  //mejorar este endpoint
  async findAll(paginationDTO: PaginationDTO): Promise<Driver[]> {
    const { limit = 10, page = 1 } = paginationDTO;

    return this.prisma.driver.findMany({
      skip: (page - 1) * limit,
      take: limit,
      where: { isActive: true },
    });
  }

  async findOne(where: Prisma.DriverWhereUniqueInput): Promise<Driver> {
    try {
      const driver = await this.prisma.driver.findFirst({
        where: { ...where, isActive: true },
      });

      if (!driver) {
        throw new RpcException({
          message: `Driver with id ${where.id} not found`,
          statusCode: HttpStatus.NOT_FOUND,
        });
      }
      return driver;
    } catch (error) {
      if (error instanceof RpcException) throw error;

      throw new RpcException({
        message: 'Error al procesar la solicitud en la base de datos',
        statusCode: HttpStatus.BAD_REQUEST,
      });
    }
  }

  // async findOne(where: Prisma.DriverWhereUniqueInput): Promise<Driver | null> {

  //   console.log('--- ENTRANDO AL MÉTODO ---');
  //   const driver = await this.prisma.driver.findFirst({
  //     where: { ...where, isActive: true },
  //   });

  //   if (!driver)
  //     throw new RpcException({
  //       message: `Driver with id ${where.id} not found`,
  //       statusCode: HttpStatus.BAD_REQUEST,
  //     });
  //   return driver;
  // }

  async update(
    where: Prisma.DriverWhereUniqueInput,
    data: Prisma.DriverUpdateInput,
  ): Promise<Driver> {
    try {
      return await this.prisma.driver.update({ where, data });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new RpcException({
          message: `Driver with id ${where.id} not found`,
          statusCode: HttpStatus.NOT_FOUND,
        });
      }
      throw new RpcException('Error interno al actualizar');
    }
  }

  async remove(where: Prisma.DriverWhereUniqueInput): Promise<Driver> {
    const driver = await this.findOne(where);

    // if (!driver)
    //   throw new RpcException({
    //     message: `Driver with id ${where.id} not found`,
    //     statusCode: HttpStatus.BAD_REQUEST,
    //   });

    return this.update({ id: driver.id }, { isActive: false });
  }
}
