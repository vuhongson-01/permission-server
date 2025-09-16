import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { History, HistoryDocument } from '../schemas/history.schema';

@Injectable()
export class HistoryService {
  constructor(
    @InjectModel(History.name) private historyModel: Model<HistoryDocument>,
  ) {}

  async findAllHistories(): Promise<History[]> {
    return this.historyModel.find().exec();
  }

  async findHistoryById(id: string): Promise<History | null> {
    return this.historyModel.findById(id).exec();
  }

  async findHistoriesByPermission(permissionId: string): Promise<History[]> {
    return this.historyModel.find({ permission_id: permissionId }).exec();
  }

  async findHistoriesByActor(actorId: string): Promise<History[]> {
    return this.historyModel.find({ actor: actorId }).exec();
  }

  async findHistoriesWithPermission(): Promise<History[]> {
    return this.historyModel.find().populate('permission_id').exec();
  }

  async findHistoriesWithActor(): Promise<History[]> {
    return this.historyModel.find().populate('actor').exec();
  }

  async findHistoriesWithAll(): Promise<History[]> {
    return this.historyModel
      .find()
      .populate('permission_id')
      .populate('actor')
      .exec();
  }

  async searchHistoriesByLogs(pattern: string): Promise<History[]> {
    return this.historyModel
      .find({ logs: { $regex: pattern, $options: 'i' } })
      .exec();
  }

  async createHistory(createHistoryDto: {
    permission_id: string;
    logs: string;
    actor: string;
  }): Promise<History> {
    const history = new this.historyModel(createHistoryDto);
    return history.save();
  }

  async updateHistory(
    id: string,
    updateHistoryDto: {
      permission_id?: string;
      logs?: string;
      actor?: string;
    },
  ): Promise<History | null> {
    return this.historyModel
      .findByIdAndUpdate(id, updateHistoryDto, { new: true })
      .exec();
  }

  async deleteHistory(id: string): Promise<boolean> {
    const result = await this.historyModel.findByIdAndDelete(id).exec();
    return !!result;
  }
}
