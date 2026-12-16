# ============================================================================
# PostgreSQL — un cluster CloudNativePG par service (database per service)
# ============================================================================
# Remplace le db-service retiré : provisionnement traité par l'infrastructure,
# pas par un microservice applicatif.

resource "random_password" "db_password" {
  for_each = var.services
  length   = 32
  special  = true
  # Exclure les caractères problématiques dans une URL
  override_special = "_-"
}

resource "kubernetes_secret" "db_credentials" {
  for_each = var.services

  metadata {
    name      = "${each.key}-db-credentials"
    namespace = kubernetes_namespace.wendii.metadata[0].name
  }

  data = {
    "username" = "wendii_${each.key}"
    "password" = random_password.db_password[each.key].result
    "database" = each.value.db_name
    "url"      = "postgresql://wendii_${each.key}:${random_password.db_password[each.key].result}@${each.key}-db-rw:5432/${each.value.db_name}?schema=public"
  }

  type = "Opaque"
}

resource "kubernetes_manifest" "postgres_cluster" {
  for_each = var.services

  manifest = {
    apiVersion = "postgresql.cnpg.io/v1"
    kind       = "Cluster"
    metadata = {
      name      = "${each.key}-db"
      namespace = kubernetes_namespace.wendii.metadata[0].name
    }
    spec = {
      instances = var.postgres_instances
      storage = {
        size = var.postgres_storage_size
      }
      bootstrap = {
        initdb = {
          database = each.value.db_name
          owner    = "wendii_${each.key}"
          secret = {
            name = kubernetes_secret.db_credentials[each.key].metadata[0].name
          }
        }
      }
      monitoring = {
        enablePodMonitor = true
      }
    }
  }

  depends_on = [helm_release.cloudnative_pg]
}