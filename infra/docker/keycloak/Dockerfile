# -------------------------------------------------------------------
# Étape 1 : image de construction (UBI complète avec gestionnaire de paquets)
# -------------------------------------------------------------------
FROM registry.access.redhat.com/ubi9:9.2 AS ubi-micro-build

# On prépare un système de fichiers racine isolé
RUN mkdir -p /mnt/rootfs

# On installe curl et ses dépendances DANS cet espace isolé,
# sans toucher à l'image finale.
RUN dnf install --installroot /mnt/rootfs curl --releasever 9 \
    --setopt install_weak_deps=false --nodocs -y && \
    dnf --installroot /mnt/rootfs clean all

# ⚠️ CORRECTION CRUCIALE : supprimer les fichiers d'identité de l'UBI
# pour ne pas écraser ceux de l'image Keycloak lors du COPY.
RUN rm -rf /mnt/rootfs/etc/group /mnt/rootfs/etc/passwd

# -------------------------------------------------------------------
# Étape 2 : image Keycloak finale (micro)
# -------------------------------------------------------------------
FROM quay.io/keycloak/keycloak:24.0

# On repasse root temporairement pour copier les fichiers
USER root

# On copie les binaires (curl) sans les fichiers passwd/group
COPY --from=ubi-micro-build /mnt/rootfs /

# On revient à l'utilisateur non-root par défaut de Keycloak
USER keycloak

# On ne redéfinit pas l'ENTRYPOINT : celui de l'image officielle est conservé.