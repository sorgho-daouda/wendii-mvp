# Configuration Vault — mode dev
# ⚠️ DEV UNIQUEMENT : stockage en mémoire, unsealed au démarrage,
# token root connu. En production : raft + auto-unseal + Vault Agent.

ui = true

listener "tcp" {
  address     = "0.0.0.0:8200"
  tls_disable = true
}

storage "inmem" {}

disable_mlock = true

api_addr = "http://0.0.0.0:8200"
cluster_addr = "http://0.0.0.0:8201"