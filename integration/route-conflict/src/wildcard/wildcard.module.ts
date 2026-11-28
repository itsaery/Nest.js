import { Module } from '@nestjs/common';
import { WildcardController } from './wildcard.controller.js';
/**
 * Módulo encargado de gestionar las rutas dinámicas mediante comodines (wildcards).
 * Registra el controlador responsable de manejar estas solicitudes..
 */
@Module({
  controllers: [WildcardController],
})
export class WildcardModule {}
