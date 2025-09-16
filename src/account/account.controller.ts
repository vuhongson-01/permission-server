import { Controller, Get, Param, Post, Put, Delete, Body } from '@nestjs/common';
import { AccountService } from './account.service';

@Controller('accounts')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Get()
  async getAllAccounts() {
    return this.accountService.findAllAccounts();
  }

  @Get(':id')
  async getAccountById(@Param('id') id: string) {
    return this.accountService.findAccountById(id);
  }

  @Get('username/:username')
  async getAccountByUsername(@Param('username') username: string) {
    return this.accountService.findAccountByUsername(username);
  }

  @Get('type/:type')
  async getAccountsByType(@Param('type') type: string) {
    return this.accountService.findAccountsByType(parseInt(type));
  }

  @Get('admin/all')
  async getAdminAccounts() {
    return this.accountService.findAdminAccounts();
  }

  @Get('user/all')
  async getUserAccounts() {
    return this.accountService.findUserAccounts();
  }

  @Post('create')
  async createAccount(@Body() createAccountDto: {
    account: string;
    type: number;
    password: string;
  }) {
    return this.accountService.createAccount(createAccountDto);
  }

  @Put(':id')
  async updateAccount(
    @Param('id') id: string,
    @Body() updateAccountDto: {
      account?: string;
      type?: number;
      password?: string;
    },
  ) {
    return this.accountService.updateAccount(id, updateAccountDto);
  }

  @Delete(':id')
  async deleteAccount(@Param('id') id: string) {
    const result = await this.accountService.deleteAccount(id);
    return { success: result };
  }
}
