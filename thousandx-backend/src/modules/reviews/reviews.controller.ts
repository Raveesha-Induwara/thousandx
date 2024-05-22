import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateReviewDto } from './dto/create-review.dto';
import { Reviews } from '../db-module/schemas/reviews.schema';

@ApiTags("Review")
@Controller("reviews")
export class ReviewsController {
  constructor(private readonly reviewService: ReviewsService) {}

  @Post()
  @ApiOperation({ summary: "Add a review" })
  async addReview(@Body() request: CreateReviewDto): Promise<any> {
    return this.reviewService.addReview(request);
  }

  @Get("/:id")
  @ApiOperation({ summary: "Get all reviews for a tasker" })
  async getReviewsList(@Param("id") id: string): Promise<Array<Reviews>> {
    return this.reviewService.getReviewsList(id);
  }

  @Get("/booking/:id")
  @ApiOperation({ summary: "Get all reviews for a specific booking" })
  async getReviews(@Param("id") id: string): Promise<Array<Reviews>> {
    return this.reviewService.getReviews(id);
  }

  @Get("average_rate/:id")
  @ApiOperation({ summary: "Get average rating of a tasker" })
  async getAverageRating(@Param("id") id: string): Promise<number> {
    return this.reviewService.getAverageRating(id);
  }
}
