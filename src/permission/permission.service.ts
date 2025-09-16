import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Permission, PermissionDocument } from '../schemas/permission.schema';

@Injectable()
export class PermissionService {
  constructor(
    @InjectModel(Permission.name)
    private permissionModel: Model<PermissionDocument>,
  ) {}

  async findAllPermissions(): Promise<Permission[]> {
    return this.permissionModel.find().exec();
  }

  async findAllCategoryPermissions(): Promise<Permission[]> {
    return this.permissionModel.find({ parent_id: null }).exec();
  }

  async findPermissionById(id: string): Promise<Permission | null> {
    return this.permissionModel.findById(id).exec();
  }

  async findPermissionsByCode(code: string): Promise<Permission[]> {
    return this.permissionModel.find({ code }).exec();
  }

  async findPermissionsWithApis(): Promise<Permission[]> {
    return this.permissionModel.find().populate('list_apis').exec();
  }

  async findPermissionsWithEntities(): Promise<Permission[]> {
    return this.permissionModel.find().populate('list_entity').exec();
  }

  async findPermissionsWithParent(): Promise<Permission[]> {
    return this.permissionModel.find().populate('parent_id').exec();
  }

  async findRootPermissions(): Promise<Permission[]> {
    return this.permissionModel.find({ parent_id: null }).exec();
  }

  async findChildPermissions(parentId: string): Promise<Permission[]> {
    return this.permissionModel.find({ parent_id: parentId }).exec();
  }

  async findPermissionsByHighlight(highlight: string): Promise<Permission[]> {
    return this.permissionModel.find({ highlight }).exec();
  }

  async searchPermissionsByPattern(pattern: string): Promise<Permission[]> {
    return this.permissionModel
      .find({
        $or: [
          { name: { $regex: pattern, $options: 'i' } },
          { code: { $regex: pattern, $options: 'i' } },
        ],
      })
      .exec();
  }

  async createPermission(createPermissionDto: {
    parent_id?: string;
    name: string;
    code: string;
    list_apis?: string[];
    list_entity?: string[];
    highlight?: string;
  }): Promise<Permission> {
    const permission = new this.permissionModel({
      parent_id: createPermissionDto.parent_id || null,
      name: createPermissionDto.name,
      code: createPermissionDto.code,
      list_apis: createPermissionDto.list_apis || [],
      list_entity: createPermissionDto.list_entity || [],
      highlight: createPermissionDto.highlight || false,
    });
    return permission.save();
  }

  async updatePermission(
    id: string,
    updatePermissionDto: {
      parent_id?: string;
      name?: string;
      code?: string;
      list_apis?: string[];
      list_entity?: string[];
      highlight?: string;
    },
  ): Promise<Permission | null> {
    return this.permissionModel
      .findByIdAndUpdate(id, updatePermissionDto, { new: true })
      .exec();
  }

  async deletePermission(id: string): Promise<boolean> {
    const result = await this.permissionModel.findByIdAndDelete(id).exec();
    return !!result;
  }
}
