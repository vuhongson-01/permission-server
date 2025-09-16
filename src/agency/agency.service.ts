import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Agency, AgencyDocument } from '../schemas/agency.schema';

@Injectable()
export class AgencyService {
  constructor(
    @InjectModel(Agency.name) private agencyModel: Model<AgencyDocument>,
  ) {}

  async findAllEntities(): Promise<Agency[]> {
    return this.agencyModel.find().exec();
  }

  async findAgencyById(id: string): Promise<Agency | null> {
    return this.agencyModel.findById(id).exec();
  }

  async findAgencyByName(name: string): Promise<Agency | null> {
    return this.agencyModel.findOne({ name }).exec();
  }

  async findAgencyByCode(code: string): Promise<Agency | null> {
    return this.agencyModel.findOne({ code }).exec();
  }

  async findEntitiesByLabel(label: string): Promise<Agency[]> {
    return this.agencyModel.find({ label }).exec();
  }

  async searchEntitiesByPattern(pattern: string): Promise<Agency[]> {
    return this.agencyModel
      .find({
        $or: [
          { name: { $regex: pattern, $options: 'i' } },
          { code: { $regex: pattern, $options: 'i' } },
          { label: { $regex: pattern, $options: 'i' } },
        ],
      })
      .exec();
  }

  async createAgency(createAgencyDto: {
    code: string;
    label: string;
    name: string;
  }): Promise<Agency> {
    const agency = new this.agencyModel(createAgencyDto);
    return agency.save();
  }

  async updateAgency(
    id: string,
    updateAgencyDto: { code?: string; label?: string; name?: string },
  ): Promise<Agency | null> {
    return this.agencyModel
      .findByIdAndUpdate(id, updateAgencyDto, { new: true })
      .exec();
  }

  async deleteAgency(id: string): Promise<boolean> {
    const result = await this.agencyModel.findByIdAndDelete(id).exec();
    return !!result;
  }
}
