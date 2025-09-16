import {
  Controller,
  Get,
  Param,
  Post,
  Put,
  Delete,
  Body,
} from '@nestjs/common';
import { PermissionService } from './permission.service';

@Controller('permissions')
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @Get()
  async getAllPermissions() {
    return this.permissionService.findAllPermissions();
  }

  @Get('categories')
  async getAllCategoryPermissions() {
    return this.permissionService.findAllCategoryPermissions();
  }

  @Get(':id')
  async getPermissionById(@Param('id') id: string) {
    return this.permissionService.findPermissionById(id);
  }

  @Get('code/:code')
  async getPermissionsByCode(@Param('code') code: string) {
    return this.permissionService.findPermissionsByCode(code);
  }

  @Get('with-apis')
  async getPermissionsWithApis() {
    return this.permissionService.findPermissionsWithApis();
  }

  @Get('with-entities')
  async getPermissionsWithEntities() {
    return this.permissionService.findPermissionsWithEntities();
  }

  @Get('with-parent')
  async getPermissionsWithParent() {
    return this.permissionService.findPermissionsWithParent();
  }

  @Get('root')
  async getRootPermissions() {
    return this.permissionService.findRootPermissions();
  }

  @Get('children/:parentId')
  async getChildPermissions(@Param('parentId') parentId: string) {
    return this.permissionService.findChildPermissions(parentId);
  }

  @Get('search/:pattern')
  async searchPermissions(@Param('pattern') pattern: string) {
    return this.permissionService.searchPermissionsByPattern(pattern);
  }

  @Post('create')
  async createPermission(
    @Body()
    createPermissionDto: {
      parent_id?: string;
      name: string;
      code: string;
      list_apis?: string[];
      list_entity?: string[];
      highlight?: string;
    },
  ) {
    return this.permissionService.createPermission(createPermissionDto);
  }

  @Put(':id')
  async updatePermission(
    @Param('id') id: string,
    @Body()
    updatePermissionDto: {
      parent_id?: string;
      name?: string;
      code?: string;
      list_apis?: string[];
      list_entity?: string[];
      highlight?: string;
    },
  ) {
    return this.permissionService.updatePermission(id, updatePermissionDto);
  }

  @Delete(':id')
  async deletePermission(@Param('id') id: string) {
    const result = await this.permissionService.deletePermission(id);
    return { success: result };
  }
}
