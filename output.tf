output "s3_bucket_name" {
  value       = aws_s3_bucket.site.bucket
  description = "S3 bucket for Angular hosting"
}

output "s3_bucket_arn" {
  value = aws_s3_bucket.site.arn
}

output "artifact_bucket_name" {
  value = aws_s3_bucket.artifacts.bucket
}

output "cloudfront_distribution_id" {
  value = aws_cloudfront_distribution.cdn.id
}

output "cloudfront_domain_name" {
  value = aws_cloudfront_distribution.cdn.domain_name
}

output "codebuild_project_name" {
  value = aws_codebuild_project.build.name
}

output "codepipeline_name" {
  value = aws_codepipeline.pipeline.name
}