export const WebuxCloudFrontOAC = {
  "Type": "AWS::CloudFront::OriginAccessControl",
  "Properties": {
    "OriginAccessControlConfig": {
      "Name": {'Fn::Sub': 'thousandx-${opt:stage}-web.s3.amazonaws.com'},
      "SigningBehavior": "always",
      "OriginAccessControlOriginType": "s3",
      "SigningProtocol": "sigv4"
    }
  }
};
export const WebuxWebBucket = {
  "Type": "AWS::S3::Bucket",
  "Properties": {
    "BucketName": {
      "Fn::Sub": "thousandx-${opt:stage}-web"
    },
    "PublicAccessBlockConfiguration": {
      "BlockPublicPolicy": false,
      "RestrictPublicBuckets": false,
      "IgnorePublicAcls": false,
      "BlockPublicAcls": false
    }
  }
};
export const WebuxWebBucketPolicy = {
  "Type": "AWS::S3::BucketPolicy",
  "DependsOn": [
    "WebuxWebBucket",
    "WebuxCloudFrontDistribution"
  ],
  "Properties": {
    "Bucket": {
      "Ref": "WebuxWebBucket"
    },
    "PolicyDocument": {
      "Id": "WebuxWebBucketPolicy",
      "Version": "2012-10-17",
      "Statement": [
        {
          "Effect": "Allow",
          "Action": [
            "s3:GetObject"
          ],
          "Resource": {
            "Fn::Join": [
              "",
              [
                "arn:aws:s3:::",
                {
                  "Ref": "WebuxWebBucket"
                },
                "/*"
              ]
            ]
          },
          "Principal": {
            "Service": "cloudfront.amazonaws.com"
          },
          "Condition": {
            "StringEquals": {
              "AWS:SourceArn": {
                "Fn::Sub": [
                  "arn:aws:cloudfront::${AWS::AccountId}:distribution/${CloudFront}",
                  {
                    "CloudFront": {'Fn::GetAtt': 'WebuxCloudFrontDistribution.Id'}
                  }
                ]
              }
            }
          }
        }
      ]
    }
  }
};
