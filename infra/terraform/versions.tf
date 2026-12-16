terraform {
  required_version = ">= 1.7.0"

  required_providers {
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = "~> 2.30"
    }
    helm = {
      source  = "hashicorp/helm"
      version = "~> 2.13"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }

  # En production, activer un backend distant (S3, GCS, Terraform Cloud) :
  # backend "s3" {
  #   bucket = "wendii-tfstate"
  #   key    = "infra/phase0/terraform.tfstate"
  #   region = "eu-west-3"
  # }
}