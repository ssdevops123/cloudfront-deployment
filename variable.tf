variable "project_name" {
  type    = string
  default = "project-s3-cdn"
}

variable "github_owner" {
  type = string
  default = "plethy"
}

variable "github_repo" {
  type = string
  default = "dashboard-sandbox"
}

variable "github_branch" {
  type    = string
  default = "PRM-19169"
}

variable "codestar_connection_arn" {
  type = string
  default = "arn:aws:codeconnections:us-west-2:136279434049:connection/6e3b9ba6-e6d6-4c6e-95d9-e098569b78a5"
}

variable "allowed_methods" {
  type    = list(string)
  default = ["GET", "HEAD", "OPTIONS"]
}

variable "cloudfront_comment" {
  type    = string
  default = "Angular hosting CDN"
}

variable "price_class" {
  type    = string
  default = "PriceClass_100"
}
variable "aws_region" {
  description = "AWS region where resources will be deployed"
  type        = string
  default     = "us-west-2"
}