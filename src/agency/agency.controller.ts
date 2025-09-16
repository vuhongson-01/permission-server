import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { AgencyService } from './agency.service';

@Controller('agency')
export class AgencyController {
  constructor(private readonly agencyService: AgencyService) {}

  @Get()
  async getAllEntities() {
    return this.agencyService.findAllEntities();
  }

  @Get(':id')
  async getAgencyById(@Param('id') id: string) {
    return this.agencyService.findAgencyById(id);
  }

  @Get('name/:name')
  async getAgencyByName(@Param('name') name: string) {
    return this.agencyService.findAgencyByName(name);
  }

  @Get('code/:code')
  async getAgencyByCode(@Param('code') code: string) {
    return this.agencyService.findAgencyByCode(code);
  }

  @Get('label/:label')
  async getEntitiesByLabel(@Param('label') label: string) {
    return this.agencyService.findEntitiesByLabel(label);
  }

  @Get('search/:pattern')
  async searchEntities(@Param('pattern') pattern: string) {
    return this.agencyService.searchEntitiesByPattern(pattern);
  }

  @Post('create')
  async createAgency(
    @Body()
    createAgencyDto: {
      name: string;
      code: string;
      label: string;
    },
  ) {
    return this.agencyService.createAgency(createAgencyDto);
  }

  @Put(':id')
  async updateAgency(
    @Param('id') id: string,
    @Body()
    updateAgencyDto: {
      name?: string;
      code?: string;
      label?: string;
    },
  ) {
    return this.agencyService.updateAgency(id, updateAgencyDto);
  }

  @Delete(':id')
  async deleteAgency(@Param('id') id: string) {
    const result = await this.agencyService.deleteAgency(id);
    return { success: result };
  }
}
