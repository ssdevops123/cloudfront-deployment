data "archive_file" "cf_invalidation_zip" {
  type        = "zip"
  source_file = "${path.module}/cloudfront_invalidate.py"
  output_path = "${path.module}/cloudfront_invalidate.zip"
}

resource "aws_lambda_function" "cf_invalidate" {
  function_name = "${var.project_name}-cf-invalidate"
  role          = aws_iam_role.cf_invalidate_lambda_role.arn
  runtime       = "python3.11"
  handler       = "cloudfront_invalidate.lambda_handler"
  timeout       = 30

  filename         = data.archive_file.cf_invalidation_zip.output_path
  source_code_hash = data.archive_file.cf_invalidation_zip.output_base64sha256
}