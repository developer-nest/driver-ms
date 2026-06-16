/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { Driver, Prisma } from 'src/generated/prisma/client';
import { RpcException } from '@nestjs/microservices';
import { status } from '@grpc/grpc-js';
import { Pagination } from './interfaces/driver.interface';

@Injectable()
export class DriverService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.DriverCreateInput): Promise<Driver> {
    try {
      return await this.prisma.driver.create({
        data,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new RpcException({
            message: `Driver with id ${data.idCard} is a unique constraint violation, a new user cannot be created with this id`,
            code: status.ALREADY_EXISTS,
          });
        }
      }
      throw new RpcException('Error interno al crear el conductor');
    }
  }
  //mejorar este endpoint
  async findAll(pagination: Pagination): Promise<{
    items: Driver[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    try {
      const { limit = 10, page = 1 } = pagination;

      const [drivers, total] = await Promise.all([
        this.prisma.driver.findMany({
          where: { isActive: true },
          skip: (page - 1) * limit,
          take: limit,
        }),
        this.prisma.driver.count({
          where: { isActive: true },
        }),
      ]);

      return {
        items: drivers,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    } catch {
      throw new RpcException({
        message: 'Error al obtener los conductores',
        code: status.INTERNAL,
      });
    }
  }

  async findOne(where: Prisma.DriverWhereUniqueInput): Promise<Driver> {
    try {
      const driver = await this.prisma.driver.findFirst({
        where: { ...where, isActive: true },
      });

      if (!driver) {
        throw new RpcException({
          message: `Driver with id ${where.id} not found`,
          code: status.NOT_FOUND,
        });
      }
      return driver;
    } catch (error) {
      //console.log('ERROR FINDONE:', error);
      if (error instanceof RpcException) throw error;

      throw new RpcException({
        message: 'Error al procesar la solicitud en la base de datos',
        code: status.INTERNAL,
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
          code: status.NOT_FOUND,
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
