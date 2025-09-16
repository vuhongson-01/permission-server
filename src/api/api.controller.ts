import { Controller, Get, Param, Post, Put, Delete, Body } from '@nestjs/common';
import { ApiService } from './api.service';

@Controller('apis')
export class ApiController {
  constructor(private readonly apiService: ApiService) {}

  @Get()
  async getAllApis() {
    return this.apiService.findAllApis();
  }

  @Get(':id')
  async getApiById(@Param('id') id: string) {
    return this.apiService.findApiById(id);
  }

  @Get('endpoint/:endpoint')
  async getApiByEndpoint(@Param('endpoint') endpoint: string) {
    return this.apiService.findApiByEndpoint(endpoint);
  }

  @Get('search/:pattern')
  async searchApisByPattern(@Param('pattern') pattern: string) {
    return this.apiService.findApisByEndpointPattern(pattern);
  }

  @Post('create')
  async createApi(@Body() createApiDto: { endpoint: string }) {
    return this.apiService.createApi(createApiDto);
  }

  @Put(':id')
  async updateApi(
    @Param('id') id: string,
    @Body() updateApiDto: { endpoint?: string },
  ) {
    return this.apiService.updateApi(id, updateApiDto);
  }

  @Delete(':id')
  async deleteApi(@Param('id') id: string) {
    const result = await this.apiService.deleteApi(id);
    return { success: result };
  }
}
