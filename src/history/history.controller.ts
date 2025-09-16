import {
  Controller,
  Get,
  Param,
  Post,
  Put,
  Delete,
  Body,
} from '@nestjs/common';
import { HistoryService } from './history.service';

@Controller('histories')
export class HistoryController {
  constructor(private readonly historyService: HistoryService) {}

  @Get()
  async getAllHistories() {
    return this.historyService.findAllHistories();
  }

  @Get(':id')
  async getHistoryById(@Param('id') id: string) {
    return this.historyService.findHistoryById(id);
  }

  @Get('permission/:permissionId')
  async getHistoriesByPermission(@Param('permissionId') permissionId: string) {
    return this.historyService.findHistoriesByPermission(permissionId);
  }

  @Get('actor/:actorId')
  async getHistoriesByActor(@Param('actorId') actorId: string) {
    return this.historyService.findHistoriesByActor(actorId);
  }

  @Get('with-permission')
  async getHistoriesWithPermission() {
    return this.historyService.findHistoriesWithPermission();
  }

  @Get('with-actor')
  async getHistoriesWithActor() {
    return this.historyService.findHistoriesWithActor();
  }

  @Get('with-all')
  async getHistoriesWithAll() {
    return this.historyService.findHistoriesWithAll();
  }

  @Get('search/:pattern')
  async searchHistories(@Param('pattern') pattern: string) {
    return this.historyService.searchHistoriesByLogs(pattern);
  }

  @Post('create')
  async createHistory(
    @Body()
    createHistoryDto: {
      permission_id: string;
      logs: string;
      actor: string;
    },
  ) {
    return this.historyService.createHistory(createHistoryDto);
  }

  @Put(':id')
  async updateHistory(
    @Param('id') id: string,
    @Body()
    updateHistoryDto: {
      permission_id?: string;
      logs?: string;
      actor?: string;
    },
  ) {
    return this.historyService.updateHistory(id, updateHistoryDto);
  }

  @Delete(':id')
  async deleteHistory(@Param('id') id: string) {
    const result = await this.historyService.deleteHistory(id);
    return { success: result };
  }
}
