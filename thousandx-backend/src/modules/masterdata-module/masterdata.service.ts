import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  OnModuleInit,
  UnprocessableEntityException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import * as console from "console";
import fetch from "node-fetch";
import { dayjs } from "../../common/Utils";
import { S3 } from "@aws-sdk/client-s3";
import { v4 as uuid } from "uuid";
import * as zlib from "zlib";
import {
  MasterData,
  MasterDataDocument,
} from "../db-module/schemas/masterdata.schema";
import { MasterDataCreateRequestDto, MasterDataDto } from "./masterdata.dto";
import { FormValidationException } from "../../common/FormValidationException";
import { ConfigService } from "@nestjs/config";
import {
  Configuration,
  ConfigurationDocument,
} from "../db-module/schemas/configuration.schema";
import { CounterService } from "../common/CounterService";

type MasterDataExportMap = Record<string, string | Record<string, any>>;
type MasterDataExport = Record<string, MasterDataExportMap>;
@Injectable()
export class MasterdataService implements OnModuleInit {
  constructor(
    @InjectModel(MasterData.name)
    private masterDataModel: Model<MasterDataDocument>,
    @InjectModel(Configuration.name)
    private configurationModel: Model<ConfigurationDocument>,
    private readonly counterService: CounterService,
    private readonly configs: ConfigService,
  ) {}

  async onModuleInit() {
    const masterDataDoc = await this.masterDataModel
      .findOne({ _id: "1" })
      .exec();
    if (masterDataDoc) {
      return;
    }
    const mastedData = {
      _id: "1",
      type: "1",
      name: {
        en: "Master Data",
      },
      status: "Active",
      data: {
        schema:
          '[\n  {\n    "type": "text",\n    "id": "schema",\n    "name": "Schema"\n  },\n  {\n    "type": "boolean",\n    "id": "exportable",\n    "props": {\n      "children": "Exportable"\n    }\n  },\n  {\n    "type": "text",\n    "id": "exportFields",\n    "name": "Export Fields"\n  }\n]',
        exportable: true,
      },
    };
    await this.masterDataModel.create(mastedData);
  }

  async createMasterData(
    request: MasterDataCreateRequestDto,
  ): Promise<MasterDataDto> {
    const existingDocument = await this.masterDataModel.findOne({
      "name.en": request.name.en,
      type: request.type,
    });
    if (!!existingDocument) {
      throw new FormValidationException({ "name.en": ["Name already exist"] });
    }
    // if (!!request.type) {
    //   const parentDocument = await this.skillCategoryModel.findById(request.categoryId);
    //   if (!parentDocument) {
    //     throw new FormValidationException({ categoryId: 'Category not found' });
    //   }
    // }

    const nextId = await this.counterService.nextId(MasterData.name);
    const created = await this.masterDataModel.create({
      ...request,
      _id: nextId,
      status: "Active",
      type: request.type,
    });
    return created.toJSON<MasterDataDto>();
  }

  async updateMasterData(
    id: string,
    request: MasterDataDto,
  ): Promise<MasterDataDto> {
    if (id !== request._id) {
      throw new ForbiddenException({ code: "NOT_ALLOWED_TO_MODIFY_ID" });
    }

    const existingDocument = await this.masterDataModel.findById(id);
    if (!existingDocument) {
      throw new BadRequestException({ code: "NOT_EXIST" });
    }

    if (existingDocument.name.en !== request.name.en) {
      const existingOtherDocument = await this.masterDataModel.findOne({
        "name.en": request.name.en,
        type: { $ne: existingDocument.type },
        _id: { $ne: id },
      });
      if (!!existingOtherDocument) {
        throw new FormValidationException({
          "name.en": "Masterdata name already exist",
        });
      }
    }

    const doc = await this.masterDataModel.findByIdAndUpdate(id, request, {
      new: true,
    });
    if (!doc) {
      throw new UnprocessableEntityException({ code: "NOT_EXIST" });
    }

    return doc.toJSON<MasterDataDto>();
  }

  async searchMasterData(
    type: string,
    page: number,
    limit: number,
    search?: string,
    sortColumn?: string,
    sortDirection?: string,
  ): Promise<any> {
    console.log("Search", search);
    const userDocs: MasterDataDocument[] = await this.masterDataModel
      .find({ type })
      .sort({
        [`${sortColumn ?? "_id"}`]: (sortDirection ?? "asc").toLowerCase(),
      } as any)
      .skip(Math.max(0, (page - 1) * limit))
      .limit(limit);
    const total = await this.masterDataModel.countDocuments({ type });
    return { data: userDocs.map((d) => d.toJSON()), total };
  }

  async getAll(type: string): Promise<any> {
    const userDocs: MasterDataDocument[] = await this.masterDataModel.find({
      type,
    });
    const total = await this.masterDataModel.countDocuments({ type });
    return { data: userDocs.map((d) => d.toJSON()), total };
  }

  async getMasterData(id: string): Promise<MasterDataDto> {
    const userDocs: MasterDataDocument = await this.masterDataModel.findOne({
      _id: id,
    });
    return userDocs.toJSON<MasterDataDto>();
  }

  async getMasterDataByName(
    type: string,
    name: string,
  ): Promise<MasterDataDto> {
    const typeData = await this.masterDataModel.findOne({
      type: 1,
      "name.en": type,
    });
    if (!typeData) {
      throw new NotFoundException();
    }

    const userDocs: MasterDataDocument = await this.masterDataModel.findOne({
      type: typeData._id,
      "name.en": name,
    });
    return userDocs.toJSON<MasterDataDto>();
  }

  async searchMasterDataForSelect(type: string): Promise<any> {
    const typeData = await this.masterDataModel.findOne({
      type: 1,
      "name.en": type,
    });
    if (!typeData) {
      throw new NotFoundException();
    }
    const userDocs: MasterDataDocument[] = await this.masterDataModel
      .find({ type: typeData._id })
      .select("name.en")
      .limit(1000);

    return userDocs
      .map((d) => d.toJSON())
      .map((v) => ({ value: v._id, label: v.name.en }));
  }

  getBase64FromUrl = async (url) => {
    const data = await fetch(url);
    return (
      "data:image/jpeg;base64," +
      Buffer.from(await data.arrayBuffer()).toString("base64")
    );
  };

  async getFoodData() {
    const categoryType = await this.masterDataModel.findOne({
      type: 1,
      "name.en": "Food Category",
    });
    const unitType = await this.masterDataModel.findOne({
      type: 1,
      "name.en": "Food Unit",
    });
    const foodType = await this.masterDataModel.findOne({
      type: 1,
      "name.en": "Food",
    });
    const allCategories = await this.masterDataModel.find({
      type: categoryType._id,
    });
    const allUnits = await this.masterDataModel.find({ type: unitType._id });
    const allFoods = await this.masterDataModel.find({ type: foodType._id });
    return {
      foods: allFoods
        .map((f) => f.toJSON())
        .map((f) => ({ ...f, ...f.data, data: undefined })),
      categories: allCategories
        .map((f) => f.toJSON())
        .map((f) => ({ ...f, ...f.data, data: undefined })),
      units: allUnits
        .map((f) => f.toJSON())
        .map((f) => ({ ...f, ...f.data, data: undefined })),
    };
  }

  async generateMasterDataFile(): Promise<void> {
    const types: MasterDataDocument[] = await this.masterDataModel
      .find({ type: "1", status: "Active", "data.exportable": true })
      .select("name.en data.exportFields")
      .exec();
    const en: MasterDataExport = {
      "Master Data": Object.fromEntries(types.map((t) => [t._id, t.name.en])),
    };
    const si: MasterDataExport = {
      "Master Data": Object.fromEntries(types.map((t) => [t._id, t.name.en])),
    };
    const ta: MasterDataExport = {
      "Master Data": Object.fromEntries(types.map((t) => [t._id, t.name.en])),
    };
    for (const t of types) {
      const json = t.toJSON();
      const exportFields: Record<string, string> =
        (json.data.exportFields ?? "").trim() !== ""
          ? JSON.parse(json.data.exportFields)
          : {};
      const data: MasterDataDocument[] = await this.masterDataModel
        .find({ type: json._id, status: "Active" })
        .select(`name ${Object.values(exportFields).join(" ")}`)
        .exec();
      const hasExportFields = Object.keys(exportFields).length > 0;
      const getFieldValue = (d: any, lang: string) => {
        if (typeof d === "object" && typeof d.en === "string") {
          return d[lang] ?? d["en"];
        }
        return d;
      };
      const getExportValue = (d: MasterData, lang: string) => {
        if (!hasExportFields) {
          return d.name[lang] ?? d.name.en;
        }
        const exp: Record<string, any> = { name: d.name[lang] ?? d.name.en };
        for (const e of Object.entries(exportFields)) {
          const paths = e[1].split(".");
          let val: any = d;
          for (const path of paths) {
            if (!val) {
              break;
            }
            val = val[path];
          }
          exp[e[0]] = getFieldValue(val, lang);
        }
        return exp;
      };
      en[t.name.en] = Object.fromEntries(
        data
          .map((d) => d.toJSON<MasterData>())
          .map((d) => [d._id, getExportValue(d, "en")]),
      );
      si[t.name.en] = Object.fromEntries(
        data
          .map((d) => d.toJSON<MasterData>())
          .map((d) => [d._id, getExportValue(d, "si")]),
      );
      ta[t.name.en] = Object.fromEntries(
        data
          .map((d) => d.toJSON<MasterData>())
          .map((d) => [d._id, getExportValue(d, "ta")]),
      );
    }

    const s3 = new S3();
    const id = uuid();
    const date = dayjs().format("YYYY/MM/DD");
    await s3.putObject({
      Bucket: this.configs.get<string>("files.s3Bucket"),
      Key: `files/masterdata/${date}/${id}/en.json`,
      ACL: "bucket-owner-full-control",
      ContentType: "application/json",
      ContentEncoding: "gzip",
      Body: zlib.gzipSync(JSON.stringify(en)),
    });
    await s3.putObject({
      Bucket: this.configs.get<string>("files.s3Bucket"),
      Key: `files/masterdata/${date}/${id}/si.json`,
      ACL: "bucket-owner-full-control",
      ContentType: "application/json",
      ContentEncoding: "gzip",
      Body: zlib.gzipSync(JSON.stringify(si)),
    });
    await s3.putObject({
      Bucket: this.configs.get<string>("files.s3Bucket"),
      Key: `files/masterdata/${date}/${id}/ta.json`,
      ACL: "bucket-owner-full-control",
      ContentType: "application/json",
      ContentEncoding: "gzip",
      Body: zlib.gzipSync(JSON.stringify(ta)),
    });
    await this.configurationModel.findOneAndUpdate(
      { _id: "masterdata.file" },
      {
        _id: "masterdata.file",
        name: "Master data file",
        value: `files/masterdata/${date}/${id}`,
      },
      { new: true, upsert: true },
    );
  }

  async getActiveFile(): Promise<{ filename: string }> {
    const config = await this.configurationModel.findById("masterdata.file");
    if (!config) {
      throw new NotFoundException();
    }
    return { filename: `s3://${config.value}` };
  }

  async getAllId(type: string): Promise<{ _id: string }[]> {
    const typeData = await this.masterDataModel.find(
      {
        type: type,
      },
      { _id: 1 },
    );
    if (!typeData) {
      throw new NotFoundException();
    }
    return typeData.map((d) => d.toJSON());
  }
}
