export const WebuxCloudFrontDistribution = {
  "Type": "AWS::CloudFront::Distribution",
    "DependsOn": [
    "WebuxWebBucket"
  ],
    "Properties": {
    "DistributionConfig": {
      "Origins": [
        {
          "DomainName": {
            "Fn::Sub": "thousandx-${opt:stage}-web.s3-ap-southeast-1.amazonaws.com"
          },
          "Id": "WebuxWebOrigin",
          "OriginAccessControlId": {'Ref': 'WebuxCloudFrontOAC'},
          "S3OriginConfig": {
            "OriginAccessIdentity": ""
          }
        },
        {
          "DomainName": {
            "Fn::Sub": [
              "${ApiGatewayRestApi}.execute-api.${AWS::Region}.amazonaws.com",
              {
                "ApiGatewayRestApi": {'Ref': 'ApiGatewayRestApi'},
              }
            ]
          },
          "Id": "ApiGatewayOrigin",
          "CustomOriginConfig": {
            "HTTPPort": 80,
            "HTTPSPort": 443,
            "OriginProtocolPolicy": "https-only"
          },
          "OriginPath": {'Fn::Sub': '/${opt:stage}'},
        },
        {
          "DomainName": {
            "Fn::Sub": "thousandx-${opt:stage}-file.s3-ap-southeast-1.amazonaws.com"
          },
          "Id": "FilesOrigin",
          "S3OriginConfig": {
            "OriginAccessIdentity": ""
          }
        }
      ],
        "Enabled": true,
        "DefaultCacheBehavior": {
        "TargetOriginId": "WebuxWebOrigin",
          "ViewerProtocolPolicy": "https-only",
          "Compress": true,
          "CachePolicyId": "658327ea-f89d-4fab-a63d-7e88639e58f6",
          "OriginRequestPolicyId": "b689b0a8-53d0-40ab-baf2-68738e2966ac"
      },
      "CacheBehaviors": [
        {
          "PathPattern": "/api/*",
          "TargetOriginId": "ApiGatewayOrigin",
          "ViewerProtocolPolicy": "https-only",
          "Compress": true,
          "CachePolicyId": "4135ea2d-6df8-44a3-9df3-4b5a84be39ad",
          "OriginRequestPolicyId": "b689b0a8-53d0-40ab-baf2-68738e2966ac",
          "AllowedMethods": [
            "GET",
            "HEAD",
            "OPTIONS",
            "PUT",
            "POST",
            "PATCH",
            "DELETE"
          ]
        },
        {
          "PathPattern": "/files/*",
          "TargetOriginId": "FilesOrigin",
          "ViewerProtocolPolicy": "https-only",
          "Compress": true,
          "CachePolicyId": "658327ea-f89d-4fab-a63d-7e88639e58f6",
          "OriginRequestPolicyId": "b689b0a8-53d0-40ab-baf2-68738e2966ac"
        }
      ],
        "CustomErrorResponses": [
        {
          "ErrorCode": 403,
          "ResponseCode": 200,
          "ErrorCachingMinTTL": 10,
          "ResponsePagePath": "/index.html"
        },
        {
          "ErrorCode": 404,
          "ResponseCode": 200,
          "ErrorCachingMinTTL": 10,
          "ResponsePagePath": "/index.html"
        }
      ]
    }
  }
};
