import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { loadConfig } from '../config.js';
export function startTelemetry() {
    const config = loadConfig();
    if (!config.OTEL_EXPORTER_OTLP_ENDPOINT)
        return null;
    const sdk = new NodeSDK({
        serviceName: config.OTEL_SERVICE_NAME ?? config.SERVICE_NAME,
        traceExporter: new OTLPTraceExporter({
            url: `${config.OTEL_EXPORTER_OTLP_ENDPOINT}/v1/traces`,
        }),
        instrumentations: [
            getNodeAutoInstrumentations({
                '@opentelemetry/instrumentation-fs': { enabled: false },
            }),
        ],
    });
    sdk.start();
    return sdk;
}
//# sourceMappingURL=telemetry.js.map