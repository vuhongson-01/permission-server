import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Account, AccountDocument } from '../schemas/account.schema';

@Injectable()
export class AccountService {
  constructor(
    @InjectModel(Account.name) private accountModel: Model<AccountDocument>,
  ) {}

  async findAllAccounts(): Promise<Account[]> {
    return this.accountModel.find().exec();
  }

  async findAccountById(id: string): Promise<Account | null> {
    return this.accountModel.findById(id).exec();
  }

  async findAccountByUsername(account: string): Promise<Account | null> {
    return this.accountModel.findOne({ account }).exec();
  }

  async findAccountsByType(type: number): Promise<Account[]> {
    return this.accountModel.find({ type }).exec();
  }

  async findAdminAccounts(): Promise<Account[]> {
    return this.accountModel.find({ type: 1 }).exec();
  }

  async findUserAccounts(): Promise<Account[]> {
    return this.accountModel.find({ type: 2 }).exec();
  }

  async createAccount(createAccountDto: {
    account: string;
    type: number;
    password: string;
  }): Promise<Account> {
    const account = new this.accountModel(createAccountDto);
    return account.save();
  }

  async updateAccount(
    id: string,
    updateAccountDto: {
      account?: string;
      type?: number;
      password?: string;
    },
  ): Promise<Account | null> {
    return this.accountModel
      .findByIdAndUpdate(id, updateAccountDto, { new: true })
      .exec();
  }

  async deleteAccount(id: string): Promise<boolean> {
    const result = await this.accountModel.findByIdAndDelete(id).exec();
    return !!result;
  }
}
