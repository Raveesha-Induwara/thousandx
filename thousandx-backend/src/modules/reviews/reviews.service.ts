import { Injectable, NotFoundException } from "@nestjs/common";
import { Reviews, ReviewDocument } from "../db-module/schemas/reviews.schema";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { CreateReviewDto } from "./dto/create-review.dto";
import { v4 as uuid } from "uuid";

@Injectable()
export class ReviewsService {
  constructor(
    @InjectModel(Reviews.name)
    private readonly reviewsModel: Model<ReviewDocument>,
  ) {}

  async addReview(request: CreateReviewDto): Promise<any> {
    const existingTasker = await this.reviewsModel
      .findOne({ taskerID: request.taskerID })
      .exec();

    const newReview: any = {
      bookingID: request.bookingID,
      clientID: request.clientID,
      comment: request.comment,
      rate: request.rate,
      date: request.date,
    };

    if (!existingTasker) {
      const reviews: Reviews = {
        _id: uuid(),
        taskerID: request.taskerID,
        averageRate: parseFloat(request.rate),
        reviews: newReview,
      };
      await this.reviewsModel.create(reviews);
    } else {
      let reviewArray: Array<object> = existingTasker.reviews;
      reviewArray.push(newReview);
      let newReviewList = { reviews: reviewArray };

      this.reviewsModel
        .findByIdAndUpdate(existingTasker._id, newReviewList, { new: true })
        .exec();
    }

    return "SUCCESS";
  }

  async getReviewCount(id: string): Promise<number> {
    const existingTasker = await this.reviewsModel
      .findOne({ taskerID: id })
      .exec();
    
    if(!existingTasker) {
      throw new NotFoundException('Invalid tasker ID');
    }

    return existingTasker.reviews.length;
  } 
}
