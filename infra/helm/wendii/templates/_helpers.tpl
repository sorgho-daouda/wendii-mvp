{{/* Nom complet d'un composant */}}
{{- define "wendii.fullname" -}}
{{- printf "%s-%s" .Release.Name .component | trunc 63 | trimSuffix "-" -}}
{{- end -}}

{{/* Labels communs */}}
{{- define "wendii.labels" -}}
app.kubernetes.io/part-of: wendii
app.kubernetes.io/managed-by: {{ .Release.Service }}
helm.sh/chart: {{ .Chart.Name }}-{{ .Chart.Version }}
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end -}}

{{/* Sélecteur */}}
{{- define "wendii.selectorLabels" -}}
app.kubernetes.io/name: {{ .component }}
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end -}}

{{/* Variables d'environnement communes */}}
{{- define "wendii.commonEnv" -}}
- name: NODE_ENV
  value: "production"
- name: AMQP_URL
  value: {{ .Values.global.rabbitmq.url | quote }}
- name: AMQP_EXCHANGE
  value: {{ .Values.global.rabbitmq.exchange | quote }}
- name: JWKS_URI
  value: {{ printf "%s/realms/%s/protocol/openid-connect/certs" .Values.global.keycloak.url .Values.global.keycloak.realm | quote }}
- name: JWT_ISSUER
  value: {{ printf "%s/realms/%s" .Values.global.keycloak.url .Values.global.keycloak.realm | quote }}
- name: JWT_AUDIENCE
  value: {{ .Values.global.keycloak.audience | quote }}
- name: OTEL_EXPORTER_OTLP_ENDPOINT
  value: {{ .Values.global.otel.endpoint | quote }}
{{- end -}}