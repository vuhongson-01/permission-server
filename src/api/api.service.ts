import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { API, APIDocument } from '../schemas/api.schema';

@Injectable()
export class ApiService {
  constructor(@InjectModel(API.name) private apiModel: Model<APIDocument>) {}

  async findAllApis(): Promise<API[]> {
    return this.apiModel.find().exec();
  }

  async findApiById(id: string): Promise<API | null> {
    return this.apiModel.findById(id).exec();
  }

  async findApiByEndpoint(endpoint: string): Promise<API | null> {
    return this.apiModel.findOne({ endpoint }).exec();
  }

  async findApisByEndpointPattern(pattern: string): Promise<API[]> {
    return this.apiModel
      .find({ endpoint: { $regex: pattern, $options: 'i' } })
      .exec();
  }

  async createApi(createApiDto: { endpoint: string }): Promise<API> {
    const api = new this.apiModel(createApiDto);
    return api.save();
  }

  async updateApi(
    id: string,
    updateApiDto: { endpoint?: string },
  ): Promise<API | null> {
    return this.apiModel
      .findByIdAndUpdate(id, updateApiDto, { new: true })
      .exec();
  }

  async deleteApi(id: string): Promise<boolean> {
    const result = await this.apiModel.findByIdAndDelete(id).exec();
    return !!result;
  }
}
