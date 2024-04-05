import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateReviewDto } from './dto/create-review.dto';

@ApiTags("Review")
@Controller("reviews")
export class ReviewsController {
  constructor(private readonly reviewService: ReviewsService) {}

  @Post()
  @ApiOperation({ summary: "Add a review" })
  addReview(@Body() request: CreateReviewDto): Promise<any> {
    return this.reviewService.addReview(request);
  }

  @Get('/count/:id')
  @ApiOperation({ summary: 'Get total review for a tasker' })
  getReviewCount(@Param('id') id: string): Promise<number> {
    return this.reviewService.getReviewCount(id);
  }
}
