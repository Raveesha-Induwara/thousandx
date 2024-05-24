import { Injectable, NotFoundException } from "@nestjs/common";
import { Reviews, ReviewsDocument } from "../db-module/schemas/reviews.schema";
import mongoose, { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { CreateReviewDto } from "./dto/create-review.dto";
import { v4 as uuid } from "uuid";
import {
  Tasker,
  TaskerDocument,
} from "../db-module/schemas/tasker-user.schema";
import { Client, ClientDocument } from "../db-module/schemas/client-user.schema";

@Injectable()
export class ReviewsService {
  constructor(
    @InjectModel(Reviews.name)
    private readonly reviewsModel: Model<ReviewsDocument>,
    @InjectModel(Tasker.name)
    private taskerModel: mongoose.Model<TaskerDocument>,
    @InjectModel(Client.name)
    private clientModel: mongoose.Model<ClientDocument>,
  ) {}

  //update average rate of a tasker
  async updateAverageRating(id: string) {
    const existingTasker = await this.taskerModel.findOne({ _id: id }).exec();

    var totalRate: number = 0;
    const reviewCount: number = existingTasker.noOfReviews + 1;

    const totalReviewList = await this.reviewsModel
      .find({ taskerID: id })
      .exec();
    totalReviewList.forEach((element) => {
      totalRate += element.rate;
    });

    const newAvgRate = parseFloat((totalRate / reviewCount).toFixed(1));

    this.taskerModel
      .findByIdAndUpdate(
        { _id: id },
        { averageRate: newAvgRate, noOfReviews: reviewCount },
        { new: true },
      )
      .exec();
  }

  async addReview(request: CreateReviewDto): Promise<any> {
    var today = new Date();
    const todayDate = today.toISOString().split("T")[0];

    const newReview: Reviews = {
      _id: uuid(),
      taskerID: request.taskerID,
      bookingID: request.bookingID,
      clientID: request.clientID,
      comment: request.comment,
      rate: request.rate,
      date: todayDate,
    };
    await this.reviewsModel.create(newReview);

    this.updateAverageRating(request.taskerID);
    return "SUCCESS";
  }

  async getReviewsList(id: string): Promise<Array<Reviews>> {
    const reviewList = await this.reviewsModel
      .find({ taskerID: id })
      .populate(
        "clientID",
        { _id: 0, firstName: 1, lastName: 1, profilePic: 1 },
        this.clientModel,
      )
      .exec();
    return reviewList.map((d) => d.toJSON());
  }

  async getReviews(id: string): Promise<Array<Reviews>> {
    const reviewList = await this.reviewsModel
      .find({ bookingID: id })
      .populate(
        "clientID",
        { _id: 0, firstName: 1, lastName: 1, profilePic: 1 },
        this.clientModel,
      )
      .exec();
    return reviewList.map((d) => d.toJSON());
  }

  async getAverageRating(id: string): Promise<number> {
    const existingTasker: any = await this.taskerModel
      .findOne({ _id: id })
      .exec();

    if (!existingTasker) {
      throw new NotFoundException("Invalid Tasker ID");
    }
    return existingTasker.averageRate;
  }
}
