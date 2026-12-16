variable "kubeconfig_path" {
  description = "Chemin vers le kubeconfig"
  type        = string
  default     = "~/.kube/config"
}

variable "kube_context" {
  description = "Contexte Kubernetes cible"
  type        = string
  default     = "docker-desktop"
}

variable "namespace" {
  description = "Namespace Kubernetes Wendii"
  type        = string
  default     = "wendii"
}

variable "postgres_storage_size" {
  description = "Taille du volume par base PostgreSQL"
  type        = string
  default     = "10Gi"
}

variable "postgres_instances" {
  description = "Nombre d'instances PostgreSQL par cluster (1 en dev, 3 en prod)"
  type        = number
  default     = 1
}

variable "services" {
  description = "Liste des services avec leur base dédiée"
  type = map(object({
    db_name = string
  }))
  default = {
    s01 = { db_name = "wendii_s01" }
    s02 = { db_name = "wendii_s02" }
    s03 = { db_name = "wendii_s03" }
    s17 = { db_name = "wendii_s17" }
    s20 = { db_name = "wendii_s20" }
    s21 = { db_name = "wendii_s21" }
  }
}