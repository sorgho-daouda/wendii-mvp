# ============================================================================
# Wendii — Provisionnement Kubernetes Phase 0
# ============================================================================
# Ce module crée :
#   - le namespace `wendii`
#   - l'opérateur CloudNativePG
#   - les clusters PostgreSQL (un par service)
#   - les secrets (DB URLs) depuis Vault
#
# Prérequis : un cluster Kubernetes accessible (kubeconfig configuré)
# et Vault initialisé avec les secrets attendus.
# ============================================================================

provider "kubernetes" {
  config_path    = var.kubeconfig_path
  config_context = var.kube_context
}

provider "helm" {
  kubernetes {
    config_path    = var.kubeconfig_path
    config_context = var.kube_context
  }
}

resource "kubernetes_namespace" "wendii" {
  metadata {
    name = var.namespace
    labels = {
      "app.kubernetes.io/part-of"    = "wendii"
      "app.kubernetes.io/component"  = "platform"
      "app.kubernetes.io/version"    = "phase0"
    }
  }
}

# ---------------------------------------------------------------------------
# Opérateur CloudNativePG (remplace le db-service retiré)
# ---------------------------------------------------------------------------
resource "helm_release" "cloudnative_pg" {
  name       = "cnpg"
  repository = "https://cloudnative-pg.github.io/charts"
  chart      = "cloudnative-pg"
  namespace  = "cnpg-system"
  create_namespace = true

  values = [yamlencode({
    replicaCount = 1
    resources = {
      requests = { cpu = "100m", memory = "128Mi" }
      limits   = { cpu = "500m", memory = "512Mi" }
    }
  })]
}