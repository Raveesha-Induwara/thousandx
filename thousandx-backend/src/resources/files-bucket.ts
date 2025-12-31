export const FileBucket = {
  "Type": "AWS::S3::Bucket",
  "Properties": {
    "BucketName": {
      "Fn::Sub": "thousandx-${opt:stage}-file"
    },
    "OwnershipControls": {
      "Rules": [
        {
          "ObjectOwnership": "BucketOwnerPreferred"
        }
      ]
    },
    "PublicAccessBlockConfiguration": {
      "BlockPublicPolicy": false,
      "RestrictPublicBuckets": false,
      "IgnorePublicAcls": false,
      "BlockPublicAcls": false
    },
    "CorsConfiguration": {
      "CorsRules": [
        {
          "AllowedHeaders": [
            "*"
          ],
          "AllowedMethods": [
            "GET",
            "POST",
            "PUT",
            "HEAD"
          ],
          "AllowedOrigins": [
            "*"
          ],
          "MaxAge": 3000
        }
      ]
    }
  }
};

export const FileBucketPolicy = {
  "Type": "AWS::S3::BucketPolicy",
    "DependsOn": [
    "FileBucket"
  ],
    "Properties": {
    "Bucket": {
      "Ref": "FileBucket"
    },
    "PolicyDocument": {
      "Id": "FileBucketPolicy",
        "Version": "2012-10-17",
        "Statement": [
        {
          "Effect": "Allow",
          "Action": [
            "s3:GetObject",
            "s3:PutObject"
          ],
          "Resource": {
            "Fn::Join": [
              "",
              [
                "arn:aws:s3:::",
                {
                  "Ref": "FileBucket"
                },
                "/*"
              ]
            ]
          },
          "Principal": {
            "AWS": "*"
          }
        }
      ]
    }
  }
}
