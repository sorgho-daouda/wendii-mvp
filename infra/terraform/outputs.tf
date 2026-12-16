output "namespace" {
  description = "Namespace Kubernetes Wendii"
  value       = kubernetes_namespace.wendii.metadata[0].name
}

output "db_urls" {
  description = "URLs de connexion PostgreSQL par service (sensible)"
  value = {
    for k, s in kubernetes_secret.db_credentials : k => s.data["url"]
  }
  sensitive = true
}

output "db_secret_names" {
  description = "Noms des secrets Kubernetes contenant les URLs PostgreSQL"
  value = {
    for k, s in kubernetes_secret.db_credentials : k => s.metadata[0].name
  }
}