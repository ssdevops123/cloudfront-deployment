resource "aws_iam_role" "cf_invalidate_lambda_role" {
  name = "${var.project_name}-cf-invalidate-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect = "Allow"
      Principal = {
        Service = "lambda.amazonaws.com"
      }
      Action = "sts:AssumeRole"
    }]
  })
}

resource "aws_iam_policy" "cf_invalidate_lambda_policy" {
  name = "${var.project_name}-cf-invalidate-policy"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect   = "Allow"
        Action = [
          "cloudfront:CreateInvalidation",
          "codepipeline:PutJobSuccessResult",
          "codepipeline:PutJobFailureResult",
          "logs:CreateLogGroup",
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ]
        Resource = "*"
      }
    ]
  })
}


resource "aws_iam_role_policy_attachment" "cf_invalidate_lambda_attach" {
  role       = aws_iam_role.cf_invalidate_lambda_role.name
  policy_arn = aws_iam_policy.cf_invalidate_lambda_policy.arn
}