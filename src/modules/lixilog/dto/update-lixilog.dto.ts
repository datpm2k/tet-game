import { PartialType } from '@nestjs/mapped-types';
import { CreateLixilogDto } from './create-lixilog.dto';

export class UpdateLixilogDto extends PartialType(CreateLixilogDto) {}
