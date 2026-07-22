/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import express from 'express';

@Controller('test')
export class TestController {
  @Get('ping')
  ping() {
    return {
      success: true,
      message: 'API is working',
      time: new Date(),
    };
  }

  @Post('test-message')
  @HttpCode(200)
  testMessage(
    @Req() req: express.Request,
    @Body() body: any,
    @Headers() headers: any,
    @Query() query: any,
  ) {
    console.log('\n================= NEW REQUEST =================');
    console.log('Time:', new Date().toISOString());
    console.log('Method:', req.method);
    console.log('URL:', req.originalUrl);
    console.log('IP:', req.ip);

    console.log('\nHeaders');
    console.dir(headers, {
      depth: null,
      colors: true,
    });

    console.log('\nQuery');
    console.dir(query, {
      depth: null,
      colors: true,
    });

    console.log('\nBody');
    console.dir(body, {
      depth: null,
      colors: true,
    });

    console.log('===============================================\n');

    return {
      success: true,
      receivedAt: new Date(),
      method: req.method,
      path: req.originalUrl,
      headers,
      query,
      body,
    };
  }
}
