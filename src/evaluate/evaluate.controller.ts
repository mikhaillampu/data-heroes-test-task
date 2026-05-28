import { Body, Controller, Post } from '@nestjs/common';
import { EvaluateService } from './evaluate.service';
import { EvaluateDto } from './evaluate.dto';
import { IEvaluationReulst } from 'src/common/interfaces';

@Controller()
export class EvaluateController {
  constructor(
    private readonly evaluateService: EvaluateService
  ) { }

  @Post('evaluate')
  evaluate(
    @Body() dto: EvaluateDto
  ): Promise<IEvaluationReulst> {
    return this.evaluateService.evaluate(dto);
   }
}