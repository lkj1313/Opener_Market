import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UploadService } from './upload.service';

class PresignedUrlDto {
  filename!: string;
  contentType!: string;
}

@ApiTags('Upload')
@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('presigned-url')
  @ApiOperation({ summary: 'S3 Presigned URL 발급' })
  @ApiResponse({ status: 201, description: '업로드 URL 및 공개 URL 반환' })
  async getPresignedUrl(@Body() dto: PresignedUrlDto) {
    return this.uploadService.getPresignedUrl(dto.filename, dto.contentType);
  }
}
